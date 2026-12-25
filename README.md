# Birthday Surprise Website 💗

A three-page birthday surprise made with HTML, CSS and JavaScript. The third page includes an animated envelope that opens to reveal the personal letter.

## Run locally
1. Extract this folder.
2. Open the `birthday-surprise` folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Enter the password: `08022027`.

## Personalise the letter
Open `letter.html` and replace the sample paragraphs and `Your name` with your own message and signature.

## Change the password
Open `js/script.js` and edit `SECRET_PASSWORD`.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `birthday-surprise`.
2. Upload all files and folders from this project (not just the ZIP).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and use the website URL it provides.

## Important privacy note
This starter uses a front-end password check. The password is visible in the JavaScript source, so it is a fun surprise gate, not secure authentication. Anyone who inspects the website code can discover it. Do not use this method to protect private or sensitive information.


## Add the Bengali song
The letter page has an audio player prepared for **Duhate Mutho Bhore**.
To make it play, place a legally obtained MP3 copy of the song at:
`assets/music/duhate-mutho-vore.mp3`

The audio file is not included in this project. Make sure you have permission to use and publish the recording on your website. The visitor can press Play in the audio controls; browsers generally do not allow music to autoplay with sound.


## YouTube birthday song
The letter page embeds the YouTube video supplied for **Duhate Mutho Bhore**.
The embed is loaded when the visitor clicks the envelope, which gives autoplay the best chance of working with sound. Browser autoplay rules and YouTube embedding availability can still prevent automatic playback; the visible player lets the visitor press Play manually.


The YouTube embed is visually hidden so the letter page has no visible video. Playback is attempted when the letter page loads. Because the embed is hidden, if the browser blocks autoplay or YouTube requires an interaction, the visitor may not have visible playback controls; autoplay is not guaranteed by browsers or YouTube.
