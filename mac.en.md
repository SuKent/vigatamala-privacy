# Vigatamala Privacy Policy (Mac)

[繁體中文](/mac.zh-Hant) · [简体中文](/mac.zh-Hans) · [English](/mac.en) · [日本語](/mac.ja) · [한국어](/mac.ko)

**Last updated: 28 December 2026**
**Applies to: Vigatamala for Mac** (for iPhone and iPad, see [/ios](/ios.en); wherever this page says "same as the iPhone version", that policy applies, with "this device" read as "this Mac")

---

## In short

**Vigatamala does not send your browsing data to us.**

The Mac version is free, has no in-app purchases, and **does not connect to our account and subscription server**. The Weather, Transit Companion and Calendar widgets use our weather and transit data service (see section 3). The app contains no analytics, telemetry, crash reporting or advertising components, and no third-party SDKs. Which sites you visit, what you look at and what you search for all stay on your Mac — **unless you turn on Auto Sync**. Then the bookmarks, Reading List, history, passwords and verification codes you choose are encrypted on your Mac before they are stored on our sync server, and we cannot open them (see section 3). The website passwords you ask the app to remember (in builds that support this feature) are also stored encrypted on this Mac, where we cannot get them (see section 2). The two-step verification keys you keep in "Codes" (in builds that support this feature) are likewise stored encrypted on this Mac, where we cannot get them (see section 2).

The rest of this policy makes three things clear: **what exactly stays on your Mac**, **where the app itself connects**, and **how you delete it** — including a few places where we have not done well enough yet.

---

## 1. What we cannot receive

- **We do not receive browsing data.** The app downloads rule lists and PTT compatibility data from our domain, and, inside the Weather, Transit Companion and Calendar widgets, reads weather, transit and holiday data. Requests for rules and PTT compatibility data carry no identifier; the only identifying information on weather and transit requests is the App Attest key identifier and signature used for verification (see item (8) in section 3). None of these requests contain what you browse.
- **No account.** The Mac version does not create a device account, does not generate an install identifier, and does not sync any transactions. When you turn on Auto Sync (in builds that support this feature), it creates keys for sync and a random place on the server (section 3); that is not an account and has nothing to do with subscriptions.
- **Sync & Transfer (in builds that support this feature).** (Same as the "Sync & Transfer" item in section 1 of the [iPhone version](/ios.en); only the differences are listed here.) Sync & Transfer is opened from the General tab of the Settings window.
- **No third-party SDKs.** No Google Analytics, Firebase, Crashlytics or Sentry, and no ad networks.
- **No tracking.** No advertising identifier, no tracking across apps.
- **Website location requests.** When a website asks for your location, macOS and WebKit show the permission prompt and you decide whether to allow it. A website you allow gets your location and handles it under its own privacy policy; Vigatamala does not collect or store the coordinates or send them to us. You can revoke this in System Settings → Privacy & Security → Location Services.
- **Camera search.** The camera button in the address bar opens your Mac's camera (built-in, Continuity Camera or external), or you can pick a photo instead (using the system photo picker: Vigatamala gets only the one photo you choose, cannot see your other photos, and needs no photo permission). QR codes and text on screen or in the photo are recognized only on this Mac; when a web address is found, the site name is shown first and you decide whether to open it. Tap a piece of text to search for it, put it in the address bar or translate it (translation is handled by macOS's built-in translation; Vigatamala does not keep the original or the translation). Only when you tap "Search with Google" (or whichever search engine the button names) is the photo you just took or picked shrunk and sent to that search engine, which handles it under its own privacy policy; the photo carries no location or other attached data, and Vigatamala neither keeps it nor sends it to us.
- **Website camera and microphone.** When a website asks to use the camera or microphone (for example, a video call), macOS and WebKit ask you site by site and you decide. A website you allow receives the video or sound and handles it under its own privacy policy; Vigatamala does not keep it or send it to us. While a site is using them, the address bar shows an indicator and you can stop it at any time. You can revoke the app's camera and microphone permissions in System Settings → Privacy & Security.
- **Downloads.** Files a website itself offers for download (such as PDFs or archives) are saved to your Downloads folder; they are your files, and the app keeps no other copy and does not send them to us. The download list in the toolbar is **kept only in memory, only while the app is open**, and is gone when you quit. The app does not offer downloading of video or music from web pages.
- **Links from other apps.** Once Vigatamala is your default browser, links you open from Mail, Messages and other apps open in the "Links" group at the far left of the tab bar, one tab per link. The tabs in that group share one set of website data (sign in on one tab and the others are signed in too), kept apart from your other tabs; when the last tab in the group is closed, that data is deleted (see "Website data" in section 2).
- **Saved passwords (in builds that support this feature).** (Same as the "Saved passwords" item in section 1 of the [iPhone version](/ios.en); only the differences are listed here.) The check uses this Mac's Touch ID or login password; for the check when filling, see section 2. If you don't want this, turn off "Offer to Save Passwords" in Settings → Passwords.
- **Verification codes (in builds that support this feature).** (Same as "Verification codes" in section 1 of the [iPhone version](/ios.en); only the differences are listed here.) Before the page opens you must pass Touch ID or enter this Mac's login password. You can scan a QR code with the Mac's camera or choose an image file that contains one; the image is read on this Mac only and is never stored or sent.
- **Reader Read Aloud (in builds that support this feature).** Read Aloud in the Reader reads the article on this Mac with a macOS voice; the article is not sent anywhere. For more natural voices, you can download them in macOS System Settings.
- **Reader key points (in builds that support this feature; requires Apple Intelligence).** Summarize Key Points in the Reader uses the Apple Intelligence model on this Mac to sum up the article in a few points, written in your app language. The article is not sent over the internet or to us, and Vigatamala does not keep the summary.
- **Page translation (in builds that support this feature).** When you choose "Translate to (your app language)" in a page's "⋯" menu, macOS translation translates the page's text into your app language on this Mac; the first time you translate a pair of languages, macOS downloads the language data from Apple. The page's text and the translation are not sent to us, and Vigatamala does not keep them; between Chinese scripts, the characters are only converted on your Mac.
- **Lottery (offered when your region is Taiwan).** The Lottery widget on the start page can scan the barcode or numbers on a receipt with your Mac's camera, or check the last three digits you type. Recognition happens only on this Mac; receipts you scan or type are **never saved** and never sent to us, and are gone when you close the screen.
- **Current location in Weather.** **Weather in the app**: only after you choose "My Location" in the Weather widget does the app read your location while you look at the weather (once when you open it; again when you refresh or come back after more than 10 minutes), rounding it to two decimal places (about 1 km) first. These coordinates are sent to Apple to look up the place name and weather (item (10) in section 3); in Taiwan, the app also asks Apple for the county or city and township you are in, and picks the warnings and work and school closures for that area on your Mac. Only when "Taiwan weather source" is set to the Central Weather Administration does it send the **county or city** code to our weather service (item (8) in section 3); coordinates and township are never sent. **The desktop Weather widget** does not read your location itself: when it shows "My Location", it uses the coordinates most recently read by the Weather window, rounded to about 1 km, stored together with the time they were read in a space on this Mac shared by the app and the widget (not included in Time Machine backups, section 2), so the app can look up the weather for it when you open it or bring it to the front. If no new location has been read for more than 6 hours, it stops doing so. To stop: choose a city in the widget's settings, remove the widget, or turn off "My Location" in your weather places.
- **Nearby stops in Transit Companion (offered when your region is Taiwan).** When you tap "Find Stops Near Me", the app reads your location once, only to sort the nearest stops and work out which county or city you are in on this Mac; the location is not sent or stored. "Walk Me There" next to a stop name gives that stop's location to Apple Maps, which guides you; the app does not send your location. The Mac version has no get-off or arrival alerts.
- **Megaphone microphone and recording.** The Megaphone in Cheer Kit can use your Mac's microphone for live amplification, record a message to replay, or read aloud what you type (with macOS's built-in speech synthesis; it can also first translate it into another language with macOS's built-in translation). Sound is processed only on this Mac and played from its speakers; it is never sent to us or anyone else, and live amplification records nothing. Only when you tap Record is one recording kept on this Mac (not backed up); the next recording replaces it, and you can tap "Delete recording" to remove it.
- **Cheer Kit multi-phone marquee.** When several devices show one marquee together or act as light sticks together, the device that starts the session (the host) sends the board text and display settings to the devices that join with the room number; joining devices send their screen size (width, height and scale), the moment you tap the screen while arranging them, and times used to sync clocks. This data travels only directly between nearby devices (item (16) in section 3), **never through our servers and never to us**; joining devices keep the text they receive only in memory, never save it, and lose it when the session ends. The first time you use it, macOS asks whether the app may find devices on your local network (the same permission as Games); if you don't allow it, the multi-phone marquee and Games cannot reach nearby devices, and nothing else is affected.
- **Currency.** The Currency widget on the start page converts amounts on this Mac. The amounts and expressions you type are **kept only in memory**, never saved and never sent to us or anyone else, and are gone when you quit the app. Exchange rates are public data downloaded when you open the widget (item (14) in section 3).
- **Radio.** The Radio widget on the start page finds internet radio stations and podcasts to listen to online. The text and country you search for (by default, from your App Store account) are sent to the station directory or Apple's podcast directory, and audio plays directly from the station's or publisher's server (item (15) in section 3); **none of these connections go through us**, and we do not know what you listen to. Favorite stations, subscribed shows, recently played and podcast progress are stored only on this Mac (section 2). The start-page tile shows only an icon and name, plus a speaker mark while playing (which says only that something is playing); it never shows the station or show you are listening to.
- **PTT.** (Same as the "PTT" item in section 1 of the [iPhone version](/ios.en); only the differences are listed here.) Your account and password are stored in this Mac's keychain (not synced to iCloud, not carried to other devices). When you tap "Add to Passwords" or "Add to Another Authenticator", the two-factor key is handed to macOS's Passwords app or the app you choose; when you copy a verification code, recovery code or key, it goes only to this Mac's clipboard and is cleared after two minutes.
- **Crisis Prep.** (Same as the "Crisis Prep" item in section 1 of the [iPhone version](/ios.en); only the differences are listed here.) The Mac version has no SOS messaging. While an alarm sound plays, Now Playing in Control Center and the menu bar shows the alarm's name and "Crisis Prep". Macs have no Lock Screen or car display.
- **Toolkit.** The Toolkit widget on the start page calculates only on this Mac and **does not go online**; camera images, sound and measured values are **never saved and never sent to us or anyone else**. The **camera** is used for the camera modes of the magnifier and protractor: it shows only the live image and results computed on your Mac, and takes no photos or video. The **microphone** is used for the sound meter and tuner: it analyzes volume and pitch live and records nothing. Tools that use the camera or microphone read them only after you tap Start, and macOS asks for any permission you have not yet granted at that moment. macOS does not give apps access to motion sensors, a barometer, a magnetometer, GPS or AR measurement, so those tools show only an explanation and read nothing. Readings and what you enter in the unit converter, unit price, bill split and tip, date calculator and counter are kept only in memory and cleared when you leave that page; **the only thing Toolkit saves is the ruler calibration** (section 2).
- **Helper, Calendar, Tool Reminders, Timetable, RSS Feeds, Games.** Same as the items of the same names in section 1 of the [iPhone version](/ios.en), with these differences: the Helper and Calendar desktop widgets sit on your Mac's desktop and in Notification Center; you can also hand Helper text you have selected in another app with "Add to Helper" in the Services menu (in builds that support this feature) — due dates and amounts are likewise recognized only on this Mac, and nothing is kept until you save it; for Games connections, see item (20) in section 3.
- **Menu bar calendar (in builds that support this feature).** Calendar can put a small item in your Mac's menu bar that shows only today's month and day (on by default; you can turn it off in Calendar's options). The item never shows any event; the panel that opens when you click it only reads the events, shifts and holidays already on this Mac, plus the system calendars you chose to show in Calendar, and they are **never sent to us or anyone else**. Opening the panel updates the holiday tables as described in item (8) in section 3. You can also turn on "Open Vigatamala at login" (off by default): it uses a macOS login item, sends no data, and can be turned off in the app or in System Settings. You can also use "Keep in menu bar when quitting with ⌘Q" (on by default): ⌘Q then only closes the windows and hides the Dock icon, and the app stays in the background to show its menu bar items; this sends no additional data. To really quit, use "Quit Vigatamala Completely".
- **Menu bar weather (in builds that support this feature).** Weather can put a weather icon and the current temperature in your Mac's menu bar (on by default; you can turn off "Show weather in menu bar" in your weather places; it does not appear until you have added a place in Weather or turned on "My Location"). The menu bar never shows a place name. It shows "My Location" if you have it turned on in Weather, otherwise the first place in your list. While the app is running (including when it stays in the menu bar after ⌘Q), the app looks up the weather for **this one place** on a timer: Apple Weather at most once an hour (item (10) in section 3); when the place is in Taiwan and "Taiwan weather source" is set to the Central Weather Administration, it reads the county or city forecast instead (at most once every fifteen minutes) and air quality and UV observations (at most once an hour; item (8) in section 3). What is sent is the same as for the desktop Weather widget: coordinates rounded to about 1 km go to Apple Weather, and only the county or city code goes to our weather service; it does not look up place names, warnings, work and school closures or the wind map, and does not contact Apple Maps. When it shows "My Location", the app reads your location about once an hour — only if you have already allowed Vigatamala to use your location; it never brings up a location prompt for this. The coordinates are rounded to about 1 km first, and the county or city and township are worked out on this Mac without asking Apple for a place name. The location and the forecast are **kept in memory only** and never written to a file; if the location cannot be read this time, the most recently read one is used; if it has never been read, the menu bar weather simply does not appear, and no other place is used instead. To stop: turn off "Show weather in menu bar", or quit the app with "Quit Vigatamala Completely".
- **Fate.** Macs cannot read motion sensors, so the digital divination blocks can be thrown only with the button; the "Finger" game reads the positions of fingers on the trackpad (or touch screen), judged only on this Mac and never saved.
- **Address bar suggestions are computed entirely on your Mac.** Every character you type is matched only against your local history and bookmarks. Most browsers send your keystrokes to a search engine for "search suggestions"; we don't.
- **Ad and tracker blocking decisions happen on your Mac.** We never send the address you are opening to any server to ask "should this be blocked?" (The fraudulent website warning built into macOS's web engine is a separate matter; see item (6) in section 3.)

---

## 2. Data stored on your Mac

The data below is stored only on this Mac. **The device key for the weather and transit service, your weather places, and the desktop Weather widget's data are the exceptions**; their purposes and what is sent are described in section 3. When you turn on Auto Sync (in builds that support this feature), the data you choose is also stored, encrypted, on our sync server.

**Time Machine and other backups**: When you back up this Mac with Time Machine or another tool, **most** of these files are copied too. That is macOS's backup mechanism, and we cannot read backups. We have not excluded bookmarks, history or tabs from backups — if we did, they would be lost when you move to a new Mac. What is actively excluded from backups is the same as in the iPhone version (the rule list cache, site icon cache, tab thumbnails, diagnostic logs, and the items marked "not backed up" below).

Before each save, the app keeps the previous version as a backup file (with a name ending in `.bak`) to recover your data if a save is interrupted; items you delete may stay in that previous version for a while, until the same data is changed again and it is overwritten.

What is stored on your Mac, where, and how to delete it is the same as the table in section 2 of the [iPhone version](/ios.en), with these differences:

- **Not present**: the web tab widget, the install identifier, Drive Safe, the parking spot, Transit Companion's ride history, and the home-screen Helper widget (replaced by the row below).
- **Website data** adds: "Links from other apps open in the 'Links' group; the tabs in that group share one set of data, which is erased when the last tab in the group is closed. Quitting the app does not erase it." The part about sub-pages is unchanged (the Mac version has sub-pages too).
- **Kept private tabs and private groups**: "long-press the group" becomes "right-click the group's tab".
- **Device key for the weather and transit service**: "stored in Keychain" becomes "stored in this Mac's keychain", and "weather and traffic" becomes "weather and transit".
- **Home-screen Weather widget** → **desktop Weather widget**: the coordinates (about 1 km) read by the Weather window and the time they were read, and the latest forecast for the place the widget shows; stored in the space shared by the app and the widget, not backed up; deleted the next time the app opens after you remove the widget or choose a city instead.
- **Home-screen Helper widget** → **desktop Helper widget**: same content as on iPhone.
- **Transit Companion**: favorites and route stop orders are the same as on iPhone; there is no ride history.
- **Toolkit**: the ruler calibration records the screen's physical size and scaling (not the iPhone model code).
- **Downloads**: not a row in the table — the files are in your Downloads folder (your own), and the list is kept only in memory.
- **Auto Sync keys and state**: "keys are in the Keychain" becomes "keys are in this Mac's keychain".
- **Your saved passwords**: the key is stored in this Mac's keychain (this Mac only, not synced to iCloud Keychain); otherwise the same as on iPhone.
- **Your saved verification codes**: the key is kept in this Mac's keychain (this Mac only, not synced to iCloud Keychain); the rest is the same as on iPhone.

**Importing and exporting bookmarks (in builds that support this feature).** You can export your bookmarks as a bookmarks file (HTML) and import a bookmarks file exported from another browser. The file is saved where you choose and is only read and written on this Mac; it is not sent to us.

### Your saved passwords (in builds that support this feature)

Same as "Your saved passwords" in section 2 of the [iPhone version](/ios.en), with "this device" read as "this Mac" and "private tab" as "private window". The differences:

- **The key** is kept in this Mac's keychain: readable only while the Mac is unlocked, this Mac only, not synced to iCloud Keychain.
- **Time Machine and other backups** copy the encrypted file, but the key does not move with it to another Mac. So if you restore a backup onto another Mac, the file cannot be opened. To take your passwords to another Mac, use sync, transfer or export.
- **The check when filling**: if this Mac has Touch ID, you must pass Touch ID before a sign-in is filled; when Touch ID can't be used at that moment (for example, the system has locked it after too many failed attempts, or the laptop lid is closed and you are using an external keyboard), the Mac asks for your login password instead. If this Mac has no Touch ID, or no fingerprint is enrolled, filling does not ask. Opening Passwords in Settings, showing or copying a password, exporting and deleting all passwords always require the check (without Touch ID, the Mac's login password).
- **Locking**: Passwords locks again after 1 minute without activity. Switching to another app does not lock it (a Mac has no such thing as the app "going to the background").
- Macs have no app switcher preview, so the sentence about covering the preview does not apply.
- **Copying a password**: the clipboard item is marked as concealed (clipboard managers that honour this convention neither record nor display it), and is cleared after 60 seconds if it is still on the clipboard. During that time other apps on this Mac can read the clipboard.
- **Export**: the file is handed to the macOS save window and stored where you choose; the app keeps no copy (if macOS creates a temporary file to show the save window, the app deletes it after saving, on cancel, when this page locks and at the next launch).
- **Suggestions from macOS and other password manager apps**: suggestions from macOS Passwords or a password manager app you have installed are a macOS feature, not the password store described here; Vigatamala cannot read what they hold. After they fill in a form and you submit it, Vigatamala still asks whether to save that sign-in.

### Your saved verification codes (in builds that support this feature)

Same as "Your saved verification codes" in section 2 of the [iPhone version](/ios.en), reading "this device" as "this Mac", with these differences:

- **Verification**: Touch ID; if the Mac has none, or it cannot be used at that moment, the Mac's login password.
- **Key**: kept in this Mac's keychain (this Mac only, not synced to iCloud Keychain). **Backups**: the encrypted file is marked as excluded from backups (Time Machine skips it).
- **Scanning**: uses this Mac's camera (built-in, Continuity Camera or external); frames are read on this Mac at short intervals and are never stored or sent. If no camera is found, use Paste, type the key, or use "Choose an Image".
- **Choose an Image** (instead of "Choose from Photos"): you pick image files in the macOS open panel; the app reads only the files you pick and searches them for QR codes on this Mac.
- **Copying**: marked as concealed content (clipboard managers that follow this convention do not record it) and kept off Universal Clipboard; after 60 seconds for a code or 2 minutes for a key, the clipboard is cleared if it still holds that content.
- **Locking**: the page locks again after 1 minute without activity. Switching to another app does not lock it, and there is no app switcher preview to cover (the Mac has no such screen).

**Two things to know**:

1. **Search terms stay in your history as addresses.** When you search from the address bar, the result is a search address containing `?q=what you typed`, and that address is recorded in your browsing history. Clearing history removes it too.
2. **"Clear Browsing History" does not clear tabs, bookmarks or Read Later.** Each of those has its own way to delete (see the table).

---

## 3. Outbound connections the app makes

Apart from the web pages you browse yourself, the app makes only these connections (numbered to match section 3 of the [iPhone version](/ios.en); where it says "same as the iPhone version", that item applies; items the Mac version does not have are marked "does not apply"):

**(1) Blocking rule downloads/updates**: same as the iPhone version (the Mac version has no Plus tier, so anyone can turn on "Automatic Rule Updates").

**(2) Now Playing artwork → the image host the page specifies**: While media plays, Now Playing in Control Center and the menu bar shows artwork, and that image's address comes from the page's own metadata. This is the only third-party connection in browsing that can happen when you are not actively looking at that page. It uses a separate network configuration without cookies or caching, and **private windows never fetch artwork and send nothing to Now Playing**. To turn it off completely: Settings → "Media" → turn off "Show Track in Now Playing".

**(3) RSS Feeds**, **(4) Images inside reader view**: same as the iPhone version.

**(5) In-app purchases**: does not apply — the Mac version has no in-app purchases.

**(6) Fraudulent website warning → Apple**: macOS's web engine checks the addresses you visit with Apple to see whether they are known fraudulent or malicious sites. This is a system feature; the query goes to Apple, and we cannot see or touch it.

**(Optional) Report a Problem**: Settings → About → "Report a Problem" opens **your own** mail app to write a message to our support address; if no mail account can send, the report is copied for you to paste into your own message instead. The app sends nothing by itself; everything is visible before you send, and you are the one who presses Send. The message is prefilled with four lines: app version, build time, system version and device type (for example, "Mac") — no serial number and no identifier of any kind. The two forms of the diagnostic log (off by default) and how they are masked are the same as in the iPhone version; "Detailed diagnostics" additionally records only the full addresses of regular tabs (the Mac version has no Drive Safe and records no location).

**(7) Device accounts and subscription sync**: does not apply — the Mac version does not connect to our account and subscription server.

**(8) Weather, transit and holiday data → `data.link2us.link`**: same as the iPhone version, but **without the Drive Safe part** (no speed camera, route speed limit, traffic or ambulance position downloads), and Transit Companion has no get-off or arrival alerts (no reading every 20 seconds in the background). The desktop Weather widget's forecast is updated only when the app opens or comes to the front (the Mac version has no background updates). The App Attest key attached to each request, the records we keep, what we have not done well yet, and what happens when it cannot connect are all the same as in the iPhone version (minus the sentences about Drive Safe). Opening the menu bar calendar (in builds that support this feature) reads the holiday tables the same way opening Calendar does, at most once an hour for the same table. When the place shown by the menu bar weather (in builds that support this feature) is in Taiwan and "Taiwan weather source" is set to the Central Weather Administration, the app reads the county or city forecast and station observations for that one place on a timer while it is running (at most once every fifteen minutes), and the Ministry of Environment's air quality and UV observations (at most once an hour); what is sent is the same as when you look at the weather in the app: only the county or city code, never coordinates.

**(9) Drive Safe → government open-data sites**: does not apply.

**(10) Weather widget → Apple Weather, Apple Maps, NOAA**: same as the iPhone version, except that the app looks up the weather for the desktop Weather widget only when the app opens or comes to the front (no background updates; to stop, remove the Weather widget from your desktop). The menu bar weather (in builds that support this feature) looks up Apple Weather for the one place it shows while the app is running, at most once an hour for the same place; what is sent is coordinates rounded to about 1 km, with no place-name lookup and no connection to Apple Maps or NOAA. To stop: turn off "Show weather in menu bar".

**(11) Work and school closures**, **(12) Lottery winning numbers**, **(13) Timer clock sync**, **(14) Exchange rates**, **(15) Radio**: same as the iPhone version.

**(16) Cheer Kit multi-phone marquee → nearby devices that join with your room number**: same as the iPhone version. When there is no shared Wi-Fi, or Wi-Fi cannot connect, the Mac connects to nearby Android phones directly over Bluetooth instead (no pairing needed; between a Mac and an iPhone only Wi-Fi is used). Only the board or game messages are sent, encrypted just like the Wi-Fi connection, and they go through no server. The first time Bluetooth is used, macOS asks whether the app may use Bluetooth; if you don't allow it, only Wi-Fi is used.

**(17) PTT**: same as the iPhone version, except that a Mac does not suspend the app: when "Stay Connected" is on, the connection is kept after you close the widget for the time you chose (5 minutes by default) and then closed; it also closes when this Mac sleeps or the network drops, and the app signs in again when you return. With "Stay Connected" off, closing the widget closes the connection.

**(18) Crisis Prep shelter maps**, **(19) Timetable**: same as the iPhone version (the timetable's identifying string is the default macOS gives apps).

**(20) Games → nearby devices that join your table**: same as the iPhone version (including "Tables Nearby"), with connections made as in item (16); because a Mac does not suspend the app, once you open a table it **keeps advertising until you end or leave the table** (including while the app is not in front).

**(21) Auto Sync and "Send to My Devices" → `sync.link2us.link` (our sync server) (in builds that support this feature)**: same as the iPhone version; in addition, while the app is open it syncs every 5 minutes (the Mac does not suspend the app). The Mac version has no Plus tiers, so "Let This Device Use My Plus" does not apply.

**Password sync (in builds that support this feature).** The sign-ins and the "Never-Ask Websites" list saved on this Mac are uploaded, and those on your other devices downloaded, only after you turn on "Passwords" in the Auto Sync list and pass the check on this Mac. It works the same way as the other synced data: each item is encrypted separately on the device and padded to a fixed size before it is sent, so the server cannot tell which items are passwords or how long a password is. **We do not have the key and cannot open them.** A changed password is queued for the next sync without waiting.

- Before it is turned on, the app lists the other devices in the group and asks you to confirm they are all yours.
- Letting a new device join, and replacing the recovery code, both require passing the check on the device first. **Any device you let in, and anyone who has the recovery code, can get your synced passwords.**
- After you remove a device, the passwords it has already downloaded cannot be taken back. If a device is lost, change the passwords of your important websites.
- When you turn off sync for "Passwords", the app asks whether to delete the passwords in the cloud as well; the ones on this Mac stay. How long the server keeps data and how long backups last are as described earlier in this item.
- To remember that you agreed (or declined) to sync passwords on this Mac, the app stores one record on the device: which group, and whether you agreed or declined. It is not backed up and stops applying when you leave that group.

**Taking passwords with Sync & Transfer (in builds that support this feature).** In the lists for "Sync with a Nearby Device" and "Save as File", "Passwords" is not selected by default, and selecting it requires the check first. When a saved file includes passwords, the file's password must be at least 12 characters. Neither method goes through our servers or anyone else's. "Sync with a Nearby Device" works in both directions: the passwords saved on the other device come across too, so the other device must also pass the check before it starts.

**Verification code sync (in builds that support this feature).** Only after you turn on "Codes" in the automatic sync list and pass verification on this Mac are the entries stored here (each one's name, service, account, key and settings, and the order) uploaded, and those on your other devices downloaded. It works the same way as passwords: each entry is encrypted on the device and padded to a fixed size before it is sent, so the server cannot tell which items are verification codes; **we do not have the key and cannot open them**.

- You can turn it on together with automatic sync the first time; if you are already syncing, you have to turn it on yourself. After another device turns it on, this one starts only once you agree and pass verification.
- **Every device you allow to join, and anyone who gets your recovery code, can obtain the keys you sync — and so can generate your codes.** If you sync both passwords and verification codes, someone with the recovery code has both, and two-step verification will not stop them. Keep the recovery code where nobody else can reach it.
- After you remove a device, the keys it already downloaded cannot be taken back. If a device is lost, set up two-step verification again on each website.
- "Sync with a Nearby Device" and "Save as File" leave verification codes out by default; they are included only if you tick them, which requires verification first, and the file's password must then be at least 12 characters.

**(22) Games "Let People Who Aren't Nearby Join" relay → `data.link2us.link` (card games and board games; builds that support this feature)**: same as item (22) of the iPhone version (once the host turns the switch on, devices that are not nearby connect to each other through our relay service; what the relay service can see is also the same). The Mac does not suspend the app, so once the host turns the switch on, it keeps accepting new players even while the app is not in front.

**(23) Adding a site's search → that site (in builds that support this feature)**: same as the iPhone version (the site's published search description file is read only when you choose "Add This Site's Search" in the page's "⋯" menu).

Apart from the above, the app makes no other outbound connections.

---

## 4. Private windows

Private browsing on the Mac happens in a separate **private window** (dark, with "Private" in the top-right corner). What it does is the same as section 4 of the [iPhone version](/ios.en), with these differences:

- No titles or artwork are sent to Now Playing.
- There is no app switcher preview (Macs have no such screen), so there is no preview cover.
- **Private group passcode**: 4–8 digits, separate from your Mac login password, and Touch ID is not used. The group locks again when you have been away from it (not viewing it in a private window, or the app not in front) for longer than the time you chose in Settings (3 minutes by default), when the screen locks or the Mac sleeps, when all private windows are closed, or when you tap "Lock Now"; it is always locked when the app is reopened. The rest (hashing, the way out if you forget the passcode, and that it is not encryption) is the same as the iPhone version.
- Files saved for kept private tabs and private groups are excluded from Time Machine backups.
- **The app does not ask to save passwords, and saves none (in builds that support this feature).** Sign-ins you have already saved can still be filled in a private window, with the same check as in section 2.

---

## 5. What we change on web pages

Same as section 5 of the [iPhone version](/ios.en), with these differences:

- **The User-Agent is always Safari's string on the Mac** (there is no mobile or desktop choice, and the shield menu has no "desktop site"). The reason is the same as on iPhone: some sites refuse service to browser strings they do not recognize, and a string matching Safari reveals less identifying information than WKWebView's default string.
- The Mac version has no extensions (in this version).
- **Sign-in forms**: same as in the iPhone version.
- We do not hold your verification keys: they exist only on your devices, and when you turn on sync, the copy on the server is one we cannot open. That also means we cannot recover them for you.

---

## 6. What we never do

- We never sell, share or rent any of your data. **We cannot receive your browsing data at all**; the key records for the weather and transit service (see section 3) are used only to provide those services and prevent abuse, and are not given to third parties.
- We do not insert ads, affiliate links or sponsored content.
- We do not track your activity across apps or websites.
- We do not offer downloading of video or music from web pages. Ordinary files a website itself offers for download are saved to your Downloads folder (section 1); Crisis Prep's "shelter map" saves a screenshot of the map at the moment you tap the button (section 2).
- We do not send your saved passwords, or anything derived from them, anywhere to check whether they have been leaked, and we do not use them for anything else.

---

## 7. Children

Same as the iPhone version (App Store age rating 16+).

---

## 8. Changes

If we add new uses of data in the future (for example, turning on extensions), we will update this policy and let you know in the app.

---

## 9. Contact

For any questions, write to: **vigatamala@link2us.link**

Developer: **Su Shih-neng**
