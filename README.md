# 🪣 s3-website-visual

An animated, beginner-friendly interactive diagram explaining how to host a **static website on AWS S3 using ACLs** (no bucket policy), with **four ways to upload the files**.

**#Buildwithvinit**

Pure HTML/CSS/JS. No dependencies. GitHub Pages ready.

## The story

**indhu**, an AWS Cloud engineer, wants to open his rented display shop to the public from his home computer.

| In the story | In AWS |
|---|---|
| Rented display shop | S3 bucket |
| Items on display | Website files |
| Front window | `index.html` |
| “Sorry” board | `error.html` |
| Permission sticker on each item | ACL (`public-read`) |
| Main shutter | Block Public Access |
| Shop address | Website endpoint |

The four ways to stock the shop: **S3 Console, CMD, Git Bash, and WinSCP**.

## ⚠️ Safety notes

- Upload **only public website files**.
- **Never** put access keys or private data in the bucket or in this project.
- The S3 website endpoint is **HTTP only**; use **CloudFront** for HTTPS.
- AWS recommends keeping **ACLs disabled** for most use cases, so this ACL method is **for learning**.

## The 8 steps

### 1. Bucket setup
1. Create a bucket with a **globally unique name** in **ap-south-1**.
2. **Object Ownership → ACLs enabled → Bucket owner preferred**.
3. **Untick “Block all public access”** and acknowledge the warning.
4. **Properties → Static website hosting → Enable**, index document `index.html`, error document `error.html`.
5. Do **NOT** add a bucket policy.
6. Website endpoint: `http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com`

### 2. Upload way 1 — S3 Console
Open bucket → **Upload** → add `index.html`, `error.html`, and the `css` and `js` folders → **Upload**.

### 3. Upload way 2 — CMD
Install the AWS CLI, configure credentials once, then sync with the public-read ACL:

```bat
aws configure
cd path\to\website-folder
aws s3 sync . s3://BUCKET-NAME --acl public-read
```

### 4. Upload way 3 — Git Bash
Same commands in Git Bash, then verify:

```bash
cd /path/to/website-folder
aws s3 sync . s3://BUCKET-NAME --acl public-read
aws s3 ls s3://BUCKET-NAME --recursive
```

### 5. Upload way 4 — WinSCP
**New Site → File protocol: Amazon S3 →** enter **Access Key ID** and **Secret Access Key → Login →** open the bucket **→ drag and drop** the files **→ Properties → give Everyone read permission** on the files.

### 6. Public access using ACL
Console → select all files and folders → **Actions → Make public using ACL**.

- Files stay **private (403 Access Denied)** without the public-read ACL.
- **Re-uploaded/overwritten files need public-read again** — the ACL does not automatically carry over.

### 7. Common errors

| Error | Fix |
|---|---|
| `403 Access Denied` | Make objects public using ACL / re-sync with `--acl public-read`; check Block Public Access |
| `404 NoSuchKey` | File missing or wrong name/case — upload it; check `index.html` spelling |
| `NoSuchWebsiteConfiguration` | Enable **Static website hosting** in bucket Properties |
| `AccessControlListNotSupported` | **Object Ownership → ACLs enabled → Bucket owner preferred** |
| “Make public using ACL” greyed out | ACLs are disabled or Block Public Access is on — fix both |
| Account-level Block Public Access still on | Turn it off in S3 **Block Public Access settings** (account and/or bucket) |
| Page downloads instead of opening | Wrong **Content-Type** — re-upload as `text/html`, e.g. `aws s3 cp index.html s3://BUCKET-NAME/index.html --acl public-read --content-type text/html` |
| AWS CLI credentials not configured | Run `aws configure` |

### 8. Complete workflow
Home computer → upload tool → Internet → S3 bucket → ACL `public-read` → website endpoint `http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com` → visitor’s browser.

## Legend — moving objects

| Object | Meaning |
|---|---|
| 📄 File | Upload |
| 🔑 Key | AWS credentials |
| ✉️ Envelope | HTTP request |
| ✅ Green check | Page loaded |
| ❌ Red cross | 403 blocked |
| 🔒 Lock | ACL permission check |
| 🔍 Magnifying glass | Troubleshooting |

Moving objects use SVG `animateMotion` with `mpath` along dashed paths.

## Features

- Left sidebar with numbered step buttons (title + subtitle)
- Auto-play every 5 seconds, plus Reset and Previous/Next
- Cumulative diagram: clicking a step shows everything from previous steps; new components fade in with a glow
- Caption card: Step Title, In Plain Words, Technical Explanation, Commands, Watch the Picture
- One large inline SVG diagram (`viewBox="0 0 1100 620"`)
- Dark navy stage with dot grid; blue AWS, teal S3 bucket, gold HTTP requests, green success, red errors
- Light/dark toggle, accessible focus states, `prefers-reduced-motion` support
- Responsive: horizontal scrolling steps and SVG on mobile

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8000
# then open http://localhost:8000
```

```bash
# Node (if you have it)
npx serve .
```

## Publish on GitHub Pages

1. Create a GitHub repository and push these files to the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / (root) → Save**.
3. Open `https://YOUR-USERNAME.github.io/REPO-NAME/` after a minute.

The included `.nojekyll` file tells GitHub Pages to serve the files as-is.

## Project structure

```
s3-website-visual/
├── index.html      # page + inline SVG diagram
├── css/
│   └── style.css   # theme, layout, SVG styles
├── js/
│   └── app.js      # 8 steps data, auto-play, controls, theme toggle
├── .nojekyll       # GitHub Pages: serve files as-is
├── LICENSE         # MIT
└── README.md
```

## Customization

- **Bucket name / region:** replace `BUCKET-NAME` and `ap-south-1` in `index.html`, `js/app.js`, and this README.
- **Steps text:** edit the `STEPS` array in `js/app.js` (title, subtitle, plain, tech, commands, watch).
- **Colors:** edit the CSS variables at the top of `css/style.css` (`--blue`, `--teal`, `--gold`, `--green`, `--red`, …).
- **Diagram:** components in `index.html` use `data-min="N"` — a component appears from step N onwards and stays visible (cumulative).
- **Auto-play speed:** change `5000` (milliseconds) in `js/app.js`.
- **Branding:** search for `#Buildwithvinit` and replace with your own tag.

## License

MIT — see [LICENSE](LICENSE).
