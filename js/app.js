"use strict";

const SAFETY =
  "Safety: upload only public website files. Never put access keys or private data in the bucket or this project. " +
  "The S3 website endpoint is HTTP only; use CloudFront for HTTPS. AWS recommends keeping ACLs disabled for most " +
  "use cases, so this ACL method is for learning.";

const STEPS = [
  {
    title: "Bucket Setup",
    subtitle: "Rent the shop and open the shutter",
    plain:
      "indhu rents a display shop (the S3 bucket), puts permission stickers on the items, lifts the main shutter, " +
      "and paints the shop address outside. index.html is the front window; error.html is the “sorry” board.",
    tech:
      "Create a bucket with a globally unique name in ap-south-1. Object Ownership → ACLs enabled → Bucket owner " +
      "preferred. Untick “Block all public access” and acknowledge the warning. Then Properties → Static website " +
      "hosting → Enable, with index document index.html and error document error.html. Do NOT add a bucket policy. " +
      "The website endpoint is http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com",
    commands:
      "# AWS Console (no commands needed)\n" +
      "S3 → Create bucket → BUCKET-NAME (globally unique) → ap-south-1\n" +
      "Object Ownership → ACLs enabled → Bucket owner preferred\n" +
      "Block Public Access → untick Block all public access → acknowledge\n" +
      "Properties → Static website hosting → Enable\n" +
      "  Index document: index.html\n  Error document: error.html",
    watch:
      "Watch the teal shop appear on the right: front window (index.html), “sorry” board (error.html), the orange " +
      "main shutter opened below it, and the blue shop-address sign with the website endpoint."
  },
  {
    title: "Upload Way 1 — S3 Console",
    subtitle: "Carry the items in by hand",
    plain:
      "indhu carries the display items into the shop himself through the AWS Console door — simple and visual, " +
      "good for a first upload.",
    tech:
      "Open the bucket in the S3 Console → Upload → Add files / Add folder: index.html, error.html, and the css " +
      "and js folders → Upload. Keep the folder structure so relative links like css/style.css keep working.",
    commands:
      "# AWS Console\nS3 → BUCKET-NAME → Upload → Add files\n" +
      "Add: index.html, error.html, css/ folder, js/ folder\n→ Upload",
    watch:
      "Watch the 📄 file travel along the dashed blue upload path from indhu’s home, through the upload tools, " +
      "into the bucket shop."
  },
  {
    title: "Upload Way 2 — CMD",
    subtitle: "AWS CLI from Command Prompt",
    plain:
      "indhu uses a delivery van (AWS CLI) from CMD: he shows his ID card once (aws configure), then sends the " +
      "whole folder to the shop in one trip, with public-read stickers already on every item.",
    tech:
      "Install the AWS CLI, run aws configure once (Access Key ID, Secret Access Key, region ap-south-1, output " +
      "json), open CMD inside the website folder, then sync everything with the public-read ACL. --acl public-read " +
      "sets the ACL sticker during upload, so files are public immediately.",
    commands:
      "aws configure\n" +
      "cd path\\to\\website-folder\n" +
      "aws s3 sync . s3://BUCKET-NAME --acl public-read",
    watch:
      "Watch the 🔑 key (AWS credentials) travel on the orange dashed path — that is aws configure proving who " +
      "indhu is — while files follow the blue upload path."
  },
  {
    title: "Upload Way 3 — Git Bash",
    subtitle: "Same CLI commands, Unix-style shell",
    plain:
      "Same delivery van, different road: Git Bash runs the exact same AWS CLI commands, then indhu checks the " +
      "shop shelves to confirm every item arrived.",
    tech:
      "In Git Bash, go to the website folder and run the same sync command with --acl public-read. Verify the " +
      "upload by listing the bucket recursively; every file (including css/ and js/) should appear.",
    commands:
      "cd /path/to/website-folder\n" +
      "aws s3 sync . s3://BUCKET-NAME --acl public-read\n" +
      "aws s3 ls s3://BUCKET-NAME --recursive",
    watch:
      "Watch the third tool light up in the toolbox. The commands are identical to CMD — only the shell changes."
  },
  {
    title: "Upload Way 4 — WinSCP",
    subtitle: "Drag and drop over S3 protocol",
    plain:
      "indhu opens WinSCP like a file-manager window into the shop: he logs in with his keys, then drags the " +
      "items from his computer straight onto the shelves.",
    tech:
      "WinSCP → New Site → File protocol: Amazon S3 → enter Access Key ID and Secret Access Key → Login → open " +
      "the bucket → drag and drop the website files → select the files → Properties → give Everyone read " +
      "permission (this sets the public-read ACL).",
    commands:
      "# WinSCP (GUI, no commands)\nNew Site → File protocol: Amazon S3\n" +
      "Access Key ID + Secret Access Key → Login\nOpen BUCKET-NAME → drag & drop files\n" +
      "Select files → Properties → Everyone: Read",
    watch:
      "Watch the fourth tool light up. The 🔑 key path shows the Access Key login; the 📄 path shows drag-and-drop."
  },
  {
    title: "Public Access Using ACL",
    subtitle: "Put a public-read sticker on every item",
    plain:
      "Stocking the shop is not enough — every item needs a “public can read” sticker (ACL). Without the sticker, " +
      "visitors see a locked item: 403 Access Denied.",
    tech:
      "S3 Console → select all files and folders → Actions → Make public using ACL. This sets each object’s ACL " +
      "to public-read (Everyone: Read). Files uploaded without --acl public-read stay private (403) until you do " +
      "this. Re-uploaded or overwritten files need public-read again — the sticker does not automatically carry over.",
    commands:
      "# AWS Console\nS3 → BUCKET-NAME → select all files & folders\n" +
      "Actions → Make public using ACL\n\n# Or re-apply with CLI:\n" +
      "aws s3 sync . s3://BUCKET-NAME --acl public-read",
    watch:
      "Watch the green ACL banner and 🏷️ stickers appear on the window and “sorry” board, and the 🔒 lock travel " +
      "its dashed path — the permission check every visitor request must pass."
  },
  {
    title: "Common Errors",
    subtitle: "Troubleshoot with the magnifying glass",
    plain:
      "When the shop door will not open, check the shutter, the stickers, and the address board — most problems " +
      "are one of these eight.",
    tech:
      "403 Access Denied → object not public: Make public using ACL / re-sync with --acl public-read; also check " +
      "Block Public Access. 404 NoSuchKey → file missing or wrong name/case: upload it and check index.html " +
      "spelling. NoSuchWebsiteConfiguration → static website hosting not enabled: Properties → enable it. " +
      "AccessControlListNotSupported → ACLs disabled: Object Ownership → ACLs enabled → Bucket owner preferred. " +
      "“Make public using ACL” greyed out → ACLs disabled or Block Public Access on: fix both settings. " +
      "Account-level Block Public Access still on → turn it off for the account/bucket (S3 Block Public Access " +
      "settings). Page downloads instead of opening → wrong Content-Type: re-upload with correct type " +
      "(text/html for .html). AWS CLI credentials not configured → run aws configure.",
    commands:
      "aws configure\n" +
      "aws s3 ls s3://BUCKET-NAME --recursive\n" +
      "aws s3 sync . s3://BUCKET-NAME --acl public-read\n" +
      "# Fix a wrong Content-Type, e.g.:\n" +
      "aws s3 cp index.html s3://BUCKET-NAME/index.html --acl public-read --content-type text/html",
    watch:
      "Watch the ❌ red cross (403 blocked) and the 🔍 magnifying glass (troubleshooting) travel their dashed " +
      "paths, and read the error card in the middle."
  },
  {
    title: "Complete Workflow",
    subtitle: "Home → upload → endpoint → visitor",
    plain:
      "The full journey: indhu stocks the shop from home, every item wears a public-read sticker, and any visitor " +
      "who knows the shop address can see the front window.",
    tech:
      "Home computer → upload tool (Console / CMD / Git Bash / WinSCP) → Internet → S3 bucket → ACL public-read " +
      "check → website endpoint http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com → visitor’s browser loads " +
      "index.html (or error.html for missing pages).",
    commands:
      "# Final check\naws s3 ls s3://BUCKET-NAME --recursive\n" +
      "# Open in a browser:\nhttp://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com",
    watch:
      "Watch the ✉️ envelope (HTTP request) travel the gold dashed path to the shop, and the ✅ green check come " +
      "back to the visitor — page loaded."
  }
];

let current = 0;
let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer = null;

const stepList = document.getElementById("stepList");
const playBtn = document.getElementById("playBtn");

STEPS.forEach((step, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "step-btn";
  btn.innerHTML =
    '<span class="step-num">' + (i + 1) + "</span><span><strong></strong><small></small></span>";
  btn.querySelector("strong").textContent = step.title;
  btn.querySelector("small").textContent = step.subtitle;
  btn.addEventListener("click", () => { show(i); restartTimer(); });
  stepList.appendChild(btn);
});

function show(index) {
  current = Math.max(0, Math.min(STEPS.length - 1, index));
  const stepNo = current + 1;
  document.querySelectorAll("[data-min]").forEach((el) => {
    const min = Number(el.getAttribute("data-min"));
    el.classList.toggle("visible", min <= stepNo);
    el.classList.toggle("is-new", min === stepNo);
  });
  document.querySelectorAll(".step-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === current);
    if (i === current) btn.setAttribute("aria-current", "step");
    else btn.removeAttribute("aria-current");
  });
  const step = STEPS[current];
  document.getElementById("capKicker").textContent = "Step " + stepNo + " of " + STEPS.length;
  document.getElementById("capTitle").textContent = step.title;
  document.getElementById("capPlain").textContent = step.plain;
  document.getElementById("capTech").textContent = step.tech;
  document.getElementById("capCommands").textContent = step.commands;
  document.getElementById("capWatch").textContent = step.watch;
  document.getElementById("capSafety").textContent = SAFETY;
  document.getElementById("prevBtn").disabled = current === 0;
  document.getElementById("nextBtn").disabled = current === STEPS.length - 1;
}

function restartTimer() {
  if (timer) clearInterval(timer);
  timer = null;
  if (playing) {
    timer = setInterval(() => show((current + 1) % STEPS.length), 5000);
  }
  playBtn.textContent = playing ? "⏸ Pause auto-play" : "▶ Play auto-play";
}

playBtn.addEventListener("click", () => { playing = !playing; restartTimer(); });
document.getElementById("resetBtn").addEventListener("click", () => { show(0); restartTimer(); });
document.getElementById("prevBtn").addEventListener("click", () => { show(current - 1); restartTimer(); });
document.getElementById("nextBtn").addEventListener("click", () => { show(current + 1); restartTimer(); });

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
});

show(0);
restartTimer();
