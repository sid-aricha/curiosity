# Everyday curiosity

Things I wonder about, from how UPI works to why elders say not to cut nails at night. Some are answered, others I'm still exploring.

**Live site:** https://sid-aricha.github.io/curiosity/

## What you can do

- Search questions, and filter by answered or still exploring
- Open a random one with **Surprise me**
- Copy a link to any question
- Add, edit and delete questions and photos from the site itself (owner only)

## How it works

A static site on GitHub Pages, with no server, database or build step.

| Path | What it holds |
| --- | --- |
| `index.html` | Page layout, styles, search and question pages |
| `questions.js` | All questions and answers, followed by the editor code |
| `images/` | Photos used in answers (created on the first upload) |

When you save, the editor commits to this repository through the GitHub API. GitHub Pages then redeploys, which can take a few minutes.

## Adding and editing

### Create a token (once)

1. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Under repository access, select only `curiosity`.
3. Set **Contents** to **Read and write**, choose an expiry date and generate the token.

### Write

1. On the live site, press **+ Add a question**, or open a question and press **Edit**.
2. Paste your token and press **Connect**. The browser remembers it.
3. Fill in the topic, question and answer. Leave the answer empty to mark it "Still exploring".
4. Paste, drag or choose photos. Each appears as a `[photo:…]` marker that you can move within the answer.
5. Press **Save and publish**.

Answers are plain text. Line breaks are kept, other formatting is not.

## Run it locally

```bash
git clone https://github.com/sid-aricha/curiosity.git
cd curiosity
python3 -m http.server 8000
```

Open http://localhost:8000. Saving from a local copy still commits to the live repository.

## Editing `questions.js` by hand

The question list must stay valid JSON: double quotes around keys and text, and no trailing commas. Keep each `id` unique, because links depend on it. Leave the `// ---- Question editor` comment in place, as the editor uses it to find where the data ends.

## Privacy and safety

- Everything published here is public, including photos. Deleted files remain in the Git history.
- Never commit your token or paste it into an issue.
- Visitors can see the edit buttons, but cannot publish without a token that has write access.
- The token is stored in your browser, where other sites on `sid-aricha.github.io` can also read it. Use **Forget token** on shared devices.
