const questions = [
  {
    "id": "upi",
    "topic": "Tech",
    "question": "How does UPI work when I scan a QR code and pay?",
    "answer": "check check check\n[photo:pmxyjdqzy2226]\n\n[photo:pmxyje7acb163]",
    "photos": {
      "pmxyjdqzy2226": "images/pmxyjdqzy2226.jpg",
      "pmxyje7acb163": "images/pmxyje7acb163.jpg"
    }
  },
  {
    "id": "remote",
    "topic": "Tech",
    "question": "How does a remote tell my TV what to do?",
    "answer": "interest ing"
  },
  {
    "id": "webb",
    "topic": "Space",
    "question": "What makes the James Webb Space Telescope different from other telescopes?",
    "answer": ""
  },
  {
    "id": "toe-rings",
    "topic": "Traditions",
    "question": "Why do women wear toe rings?",
    "answer": ""
  },
  {
    "id": "nails",
    "topic": "Traditions",
    "question": "Why do elders say we shouldn’t cut our nails at night?",
    "answer": ""
  },
  {
    "id": "evil-eye",
    "topic": "Traditions",
    "question": "Why do people use salt and lemon to ward off the evil eye?",
    "answer": ""
  },
  {
    "id": "internet",
    "topic": "Tech",
    "question": "How does the internet work?",
    "answer": ""
  },
  {
    "id": "screens",
    "topic": "Tech",
    "question": "How does information turn into an image on a screen?",
    "answer": ""
  },
  {
    "id": "engines",
    "topic": "Machines",
    "question": "Does a 350 cc engine always generate more power? What decides it?",
    "answer": ""
  },
  {
    "id": "signals",
    "topic": "Tech",
    "question": "How does a call find my phone, and how does a TV find the channel I choose?",
    "answer": ""
  },
  {
    "id": "irctc",
    "topic": "Travel",
    "question": "How does IRCTC decide which berth I get?",
    "answer": ""
  },
  {
    "id": "learning-art",
    "topic": "Body",
    "question": "What changes in my brain when I learn a new art form?",
    "answer": ""
  },
  {
    "id": "camera",
    "topic": "Tech",
    "question": "What makes a camera professional, and how does it compare with the human eye?",
    "answer": ""
  },
  {
    "id": "learning",
    "topic": "Tech",
    "question": "How similar is reinforcement learning to human learning? What makes us different?",
    "answer": ""
  },
  {
    "id": "launch",
    "topic": "Space",
    "question": "What are those huge clouds around a rocket at launch?",
    "answer": ""
  },
  {
    "id": "paint",
    "topic": "Materials",
    "question": "What gives paint its colour, and why do some paints last longer?",
    "answer": ""
  },
  {
    "id": "perception",
    "topic": "Body",
    "question": "How do we make sense of what we see and hear?",
    "answer": ""
  },
  {
    "id": "jet-fuel",
    "topic": "Travel",
    "question": "Why do aeroplanes use different fuel from cars?",
    "answer": ""
  },
  {
    "id": "colours",
    "topic": "Nature",
    "question": "Why are leaves green, stems often brown, blood red, and skin so many shades?",
    "answer": ""
  },
  {
    "id": "signal-colours",
    "topic": "Traditions",
    "question": "Why does red mean danger and green mean safe?",
    "answer": ""
  },
  {
    "id": "tiles",
    "topic": "Materials",
    "question": "How are tiles made?",
    "answer": ""
  },
  {
    "id": "ink",
    "topic": "Materials",
    "question": "What is ink made of, and why do some pens write more smoothly?",
    "answer": ""
  },
  {
    "id": "inverter",
    "topic": "Machines",
    "question": "How does an inverter work?",
    "answer": "When the mains power goes out, a home inverter can run appliances from a battery. The battery supplies direct current (DC), which flows in one direction. Appliances designed for mains electricity expect alternating current (AC), which reverses direction repeatedly.\n\nInside the inverter, electronic switches rapidly change the direction in which the battery drives current through a circuit. Other components shape the output and bring it to the voltage the appliances need. The energy comes from the battery, so connecting more appliances usually means a shorter backup time."
  },
  {
    "id": "petrol",
    "topic": "Travel",
    "question": "How does petrol reach the bunks where we fill up?",
    "answer": ""
  },
  {
    "id": "electric-vehicles",
    "topic": "Machines",
    "question": "What hazards are people talking about when they discuss electric vehicles?",
    "answer": ""
  },
  {
    "id": "nail-polish",
    "topic": "Traditions",
    "question": "Why did people invent nail polish?",
    "answer": ""
  },
  {
    "id": "black-holes",
    "topic": "Space",
    "question": "What makes a black hole?",
    "answer": ""
  },
  {
    "id": "immunity",
    "topic": "Body",
    "question": "If our immune system can fight viruses, how can cancer escape it?",
    "answer": ""
  },
  {
    "id": "rubber",
    "topic": "Materials",
    "question": "How is rubber made?",
    "answer": ""
  },
  {
    "id": "expansion",
    "topic": "Space",
    "question": "How can the universe keep expanding? Does it need a container?",
    "answer": ""
  },
  {
    "id": "vision",
    "topic": "Body",
    "question": "Why does an upside-down image form in our eyes, and what does that mean for how we see?",
    "answer": ""
  },
  {
    "id": "goosebumps",
    "topic": "Body",
    "question": "What causes goosebumps, and what purpose do they serve?",
    "answer": ""
  },
  {
    "id": "meditation",
    "topic": "Traditions",
    "question": "Why do some meditation practices focus attention between the eyebrows?",
    "answer": ""
  },
  {
    "id": "chakras",
    "topic": "Traditions",
    "question": "What are chakras?",
    "answer": ""
  },
  {
    "id": "alcohol",
    "topic": "Body",
    "question": "Does drinking alcohol actually keep us warm?",
    "answer": ""
  },
  {
    "id": "insulation",
    "topic": "Body",
    "question": "How does fat keep us warm, and how do we sense the cold around us?",
    "answer": ""
  },
  {
    "id": "floaters",
    "topic": "Body",
    "question": "What are the floaters that drift across my vision?",
    "answer": ""
  },
  {
    "id": "imax",
    "topic": "Tech",
    "question": "What makes an IMAX screen different from a regular cinema screen?",
    "answer": ""
  },
  {
    "id": "nuclear",
    "topic": "Machines",
    "question": "What makes it difficult to expand nuclear power capacity?",
    "answer": ""
  },
  {
    "id": "geyser",
    "topic": "Machines",
    "question": "How does a geyser heat the water in my bathroom?",
    "answer": ""
  },
  {
    "id": "sleep-direction",
    "topic": "Traditions",
    "question": "Why do elders say not to sleep with your head pointing north? Does Earth’s magnetic field play a role?",
    "answer": ""
  },
  {
    "id": "traffic",
    "topic": "Tech",
    "question": "How does Google Maps know there’s a traffic jam ahead?",
    "answer": ""
  },
  {
    "id": "animal-senses",
    "topic": "Nature",
    "question": "Why can dogs smell things we can’t and eagles see farther than us?",
    "answer": ""
  },
  {
    "id": "tulasi",
    "topic": "Traditions",
    "question": "Why do people say every home should have a tulasi plant?",
    "answer": ""
  },
  {
    "id": "blackout",
    "topic": "Machines",
    "question": "How can a whole city lose power when the grid is so sophisticated?",
    "answer": ""
  },
  {
    "id": "panchangam",
    "topic": "Traditions",
    "question": "How did the Panchangam predict festival dates before telescopes?",
    "answer": ""
  },
  {
    "id": "yawning",
    "topic": "Body",
    "question": "Why do I yawn when someone else yawns?",
    "answer": ""
  },
  {
    "id": "gps",
    "topic": "Tech",
    "question": "How does GPS know where I am?",
    "answer": ""
  },
  {
    "id": "stainless-steel",
    "topic": "Materials",
    "question": "If stainless steel is mostly iron, why does it resist rust?",
    "answer": ""
  },
  {
    "id": "temperature",
    "topic": "Body",
    "question": "Does body temperature always stay at 37°C? How is it regulated?",
    "answer": ""
  },
  {
    "id": "tides",
    "topic": "Space",
    "question": "How does the Moon create tides?",
    "answer": ""
  },
  {
    "id": "time",
    "topic": "Body",
    "question": "Why does time drag in a boring lecture or when I’m sad, and fly when I’m having fun?",
    "answer": ""
  },
  {
    "id": "propellers",
    "topic": "Travel",
    "question": "How do propellers help a plane stay airborne, and what’s the maths behind it?",
    "answer": ""
  },
  {
    "id": "noise-cancellation",
    "topic": "Tech",
    "question": "How does noise cancellation work?",
    "answer": ""
  },
  {
    "id": "sleep",
    "topic": "Body",
    "question": "Why do we need sleep, and what does the brain do during deep sleep?",
    "answer": ""
  },
  {
    "id": "earthquakes",
    "topic": "Nature",
    "question": "What makes the ground move during an earthquake?",
    "answer": ""
  },
  {
    "id": "thunderstorms",
    "topic": "Nature",
    "question": "How do ordinary-looking clouds turn into powerful thunderstorms?",
    "answer": ""
  },
  {
    "id": "swarms",
    "topic": "Nature",
    "question": "How do bees, ants, and birds coordinate in large groups without a leader?",
    "answer": ""
  },
  {
    "id": "desalination",
    "topic": "Nature",
    "question": "How do Arab countries manage waste when they rely on the same sea for desalination?",
    "answer": ""
  },
  {
    "id": "metabolism",
    "topic": "Body",
    "question": "Why can two people eat similar meals and gain different amounts of weight?",
    "answer": ""
  },
  {
    "id": "howrah",
    "topic": "Travel",
    "question": "How does Howrah Bridge span the river without pillars in the water?",
    "answer": ""
  },
  {
    "id": "handover",
    "topic": "Tech",
    "question": "How does my phone stay connected as a high-speed train passes from tower to tower?",
    "answer": ""
  },
  {
    "id": "grey-hair",
    "topic": "Body",
    "question": "Why do individual hairs turn grey at different times?",
    "answer": ""
  },
  {
    "id": "hairline",
    "topic": "Body",
    "question": "Why does hair loss often start at the temples?",
    "answer": ""
  },
  {
    "id": "sweat",
    "topic": "Body",
    "question": "Why does sweat develop an odour, and does it serve a purpose?",
    "answer": ""
  },
  {
    "id": "rivers",
    "topic": "Nature",
    "question": "Where do South Indian rivers begin?",
    "answer": ""
  },
  {
    "id": "pattilu",
    "topic": "Traditions",
    "question": "Why do women wear pattilu (anklets)?",
    "answer": ""
  },
  {
    "id": "bindi",
    "topic": "Traditions",
    "question": "Why is a bindi traditionally placed between the eyebrows?",
    "answer": ""
  },
  {
    "id": "gorintaku",
    "topic": "Traditions",
    "question": "Why do we apply gorintaku (henna)? What’s behind the custom?",
    "answer": ""
  }
];


// ---- Question editor: open your page with ?edit at the end of the address ----
(function () {
  const API = "https://api.github.com/repos/sid-aricha/curiosity/";
  const MARK = "// ---- Question editor";
  const TOKEN = "curiosityToken", DRAFTS = "questionEdits";
  const local = {}; // photos saved this visit, shown before GitHub Pages catches up

  function fill(box, text, photos) {
    box.replaceChildren(...text.split(/\[photo:(\w+)\]/).map((part, i) => {
      if (i % 2 === 0) return document.createTextNode(part);
      if (!photos[part]) return document.createTextNode("");
      const img = document.createElement("img");
      img.src = local[photos[part]] || photos[part];
      img.alt = "Photo in the answer";
      img.style.cssText = "display:block;max-width:100%;height:auto;border-radius:10px;margin:8px 0";
      return img;
    }));
  }
  function showPhotos() {
    const q = questions.find((x) => "#q/" + x.id === location.hash);
    if (q && q.photos) fill(document.getElementById("answer"), q.answer, q.photos);
  }

  function read(key) { try { return localStorage.getItem(key) || ""; } catch (e) { return ""; } }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  let token = read(TOKEN);

  async function gh(path, method = "GET", body) {
    const res = await fetch(API + path, {
      method, cache: "no-store",
      headers: { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" },
      body: body && JSON.stringify(body)
    });
    if (res.ok) return res.json();
    const error = new Error(
      res.status === 401 ? "GitHub rejected the token. Paste a new one." :
      res.status === 403 || (res.status === 404 && method !== "GET") ? "The token can't write to this repo. Check Contents: Read and write." :
      "GitHub error " + res.status + ". Try again.");
    error.status = res.status;
    throw error;
  }
  const toBase64 = (text) => {
    let s = "";
    for (const b of new TextEncoder().encode(text)) s += String.fromCharCode(b);
    return btoa(s);
  };
  const fromBase64 = (b64) =>
    new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

  // Always read the newest questions.js from GitHub, not the cached page copy.
  async function latest() {
    const { sha } = await gh("contents/questions.js");
    const text = fromBase64((await gh("git/blobs/" + sha)).content);
    const head = text.split(MARK)[0];
    const list = JSON.parse(head.slice(head.indexOf("["), head.lastIndexOf("]") + 1));
    return { sha, list, code: text.slice(text.indexOf(MARK)) };
  }

  function start() {
    showPhotos();
    window.addEventListener("hashchange", showPhotos);
    const arrow = `select { appearance: none; -webkit-appearance: none; padding-right: 44px; background: #fffef9 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%2320372f' stroke-width='2'%3E%3Cpath d='M1 1l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 16px center; }`;
    const style = document.createElement("style");
    style.textContent = arrow + " .add { background: #20372f; border-color: #20372f; color: #fff; font-weight: 600; } #edit { margin-right: 10px; } @media (max-width: 600px) { main, header { padding: 18px; } h1 { margin: 24px 0 20px; } .controls input { flex-basis: 100%; } .controls select, .controls .add { flex: 1; min-width: 0; } article { margin: 16px auto; } }";
    document.head.appendChild(style);

    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `
<style>
  * { box-sizing: border-box; font: 15px/1.5 system-ui, sans-serif; }
  button, select, input, textarea { border: 1px solid #8a94a6; border-radius: 6px; padding: 8px 10px; background: #fff; color: #172033; }
  button { cursor: pointer; }
  button:disabled { opacity: .5; }
  .main { background: #1f4fd1; border-color: #1f4fd1; color: #fff; }
  #open { position: fixed; right: 16px; bottom: 16px; z-index: 99999; }
  dialog { width: min(600px, 94vw); max-height: 92vh; border: 0; border-radius: 10px; padding: 18px; background: #fff; color: #172033; }
  dialog::backdrop { background: rgba(10,15,30,.55); }
  fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
  label { display: block; margin-top: 10px; }
  label > * { display: block; width: 100%; margin-top: 4px; }
  .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
  figure { margin: 10px 0; }
  img { display: block; max-width: 100%; max-height: 220px; margin-bottom: 4px; }
  p { margin: 10px 0 0; min-height: 1.5em; }
  ${arrow}
  @media (max-width: 600px) {
    dialog { width: 100vw; height: 100dvh; max-height: 100dvh; padding: 0 16px env(safe-area-inset-bottom); }
    input, textarea, select { font-size: 16px; }
    button { min-height: 44px; }
    h2 { font-size: 28px; margin-top: 18px; }
    #answer { min-height: 180px; }
    img { max-width: 100%; }
    figure { max-width: 100%; }
  }
</style>
<dialog><fieldset id="all">
  <label>GitHub token (stays in this browser)<input id="token" type="password" autocomplete="off"></label>
  <div class="row"><button id="connect">Connect</button><button id="forget">Forget token</button></div>
  <fieldset id="form" disabled>
    <label>Pick a question<select id="pick"></select></label>
    <label>Topic<input id="topic"></label>
    <label>Question<textarea id="question" rows="2"></textarea></label>
    <label>Answer<textarea id="answer" rows="8"></textarea></label>
    <label>Add photos (or paste / drag them in)<input id="file" type="file" accept="image/*" multiple></label>
    <div id="preview"></div>
    <div class="row">
      <button id="save" class="main">Save and publish</button>
      <button id="remove">Delete question</button>
    </div>
  </fieldset>
  <div class="row"><button id="close">Close</button></div>
</fieldset>
<p id="status" role="status"></p></dialog>`;
    const $ = (id) => root.getElementById(id);
    const dialog = root.querySelector("dialog");
    const say = (text) => ($("status").textContent = text);
    let list = [], photos = {}, current = "", loaded = "", dirty = false, armed = false;
    let drafts = {};
    try { drafts = JSON.parse(read(DRAFTS)) || {}; } catch (e) {}

    function preview() {
      const keys = [...$("answer").value.matchAll(/\[photo:(\w+)\]/g)].map((m) => m[1]);
      $("preview").replaceChildren(...keys.filter((k) => photos[k]).map((k) => {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = local[photos[k]] || photos[k];
        img.alt = "Photo " + k;
        const del = document.createElement("button");
        del.textContent = "Delete photo";
        del.onclick = () => {
          $("answer").value = $("answer").value.split("[photo:" + k + "]").join("").trim();
          dirty = true;
          preview();
          say("Photo removed. Press Save and publish to delete its file.");
        };
        figure.append(img, del);
        return figure;
      }));
    }

    function show(id) {
      current = id;
      dirty = armed = false;
      const saved = list.find((q) => q.id === id);
      loaded = JSON.stringify(saved || null);
      const q = (drafts[id] && drafts[id].item) || saved || {};
      const ids = new Set(list.map((x) => x.id));
      const extra = Object.values(drafts).map((d) => d.item).filter((x) => x && !ids.has(x.id));
      $("pick").replaceChildren(new Option("+ New question", ""), ...list.concat(extra).map((x) =>
        new Option((drafts[x.id] ? "(draft) " : x.answer.trim() ? "✓ " : "○ ") + x.question, x.id)));
      $("pick").value = id;
      for (const k of ["topic", "question", "answer"]) $(k).value = q[k] || "";
      photos = { ...q.photos };
      $("remove").disabled = !id;
      preview();
    }

    async function busy(message, work) {
      $("all").disabled = true;
      say(message);
      try { await work(); }
      catch (e) { say(e.message); }
      $("all").disabled = false;
    }

    async function connect(id = "") {
      token = $("token").value.trim() || token;
      if (!token) return say("Paste your GitHub token, then press Connect.");
      await busy("Connecting…", async () => {
        list = (await latest()).list;
        write(TOKEN, token);
        $("token").value = "";
        $("form").disabled = false;
        show(id);
        say("Connected.");
      });
    }

    // Writes one question (or removes it), then deletes photo files nothing uses.
    async function publish(id, item) {
      for (let attempt = 0; ; attempt++) {
        const remote = await latest();
        const i = remote.list.findIndex((q) => q.id === id);
        const before = i < 0 ? null : remote.list[i];
        if (JSON.stringify(before) !== loaded) {
          list = remote.list;
          throw new Error("This question changed on another device. Copy your text, then pick it again.");
        }
        if (!item) remote.list.splice(i, 1);
        else if (i < 0) remote.list.push(item);
        else remote.list[i] = item;
        const text = "const questions = " + JSON.stringify(remote.list, null, 2) + ";\n\n\n" + remote.code;
        try {
          await gh("contents/questions.js", "PUT", { message: "Update " + id, content: toBase64(text), sha: remote.sha });
        } catch (e) {
          if (e.status === 409 && attempt < 2) continue;
          throw e;
        }
        list = remote.list;
        changed = true;
        const used = new Set(list.flatMap((q) => Object.values(q.photos || {})));
        let failed = 0;
        for (const path of Object.values((before && before.photos) || {})) {
          if (!path.startsWith("images/") || used.has(path)) continue;
          try {
            const { sha } = await gh("contents/" + path);
            await gh("contents/" + path, "DELETE", { message: "Delete " + path, sha });
          } catch (e) { if (e.status !== 404) failed++; }
        }
        delete drafts[id];
        write(DRAFTS, JSON.stringify(drafts));
        return failed;
      }
    }
    const done = (failed) => say("Published. The live page can take a few minutes to update." +
      (failed ? " " + failed + " photo file(s) could not be deleted; remove them on GitHub." : ""));

    $("save").onclick = () => busy("Publishing… keep this tab open.", async () => {
      const question = $("question").value.trim();
      const topic = $("topic").value.trim();
      const answer = $("answer").value.trim();
      if (!question || !topic) return say("Add both a topic and a question.");
      const id = current || "q-" + Date.now().toString(36);
      const kept = {};
      for (const [key, src] of Object.entries(photos)) {
        if (!answer.includes("[photo:" + key + "]")) continue;
        if (src.startsWith("data:")) {
          const path = "images/" + key + ".jpg";
          if (!local[path]) {
            await gh("contents/" + path, "PUT", { message: "Add " + path, content: src.split(",")[1] });
            local[path] = src;
          }
          kept[key] = path;
        } else kept[key] = src;
      }
      const item = { id, topic, question, answer };
      if (Object.keys(kept).length) item.photos = kept;
      const failed = await publish(id, item);
      show(id);
      done(failed);
    });

    $("remove").onclick = () => {
      if (!armed) { armed = true; return say("Press Delete question again to remove it and its photos."); }
      busy("Deleting…", async () => {
        let failed = 0;
        if (loaded === "null") { delete drafts[current]; write(DRAFTS, JSON.stringify(drafts)); }
        else failed = await publish(current, null);
        show("");
        done(failed);
      });
    };

    async function addPhotos(files) {
      if ($("form").disabled || $("all").disabled) return;
      await busy("Preparing photos…", async () => {
        for (const file of files) {
          if (!file.type.startsWith("image/")) continue;
          const bitmap = await createImageBitmap(file);
          const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(bitmap.width * scale);
          canvas.height = Math.round(bitmap.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const key = "p" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
          photos[key] = canvas.toDataURL("image/jpeg", 0.85);
          const box = $("answer");
          box.setRangeText("\n[photo:" + key + "]\n", box.selectionStart, box.selectionEnd, "end");
          dirty = true;
        }
        preview();
        say("Photo added. Press Save and publish to upload it.");
      });
    }

    let wanted = "", changed = false;
    function openEditor(id) {
      wanted = id;
      dialog.showModal();
      say("");
      if (!$("form").disabled) show(id);
      else if (token) connect(id);
      else say("Paste your GitHub token, then press Connect.");
    }
    function pageButton(id, text, where, onClick) {
      const button = document.createElement("button");
      button.id = id;
      button.type = "button";
      button.textContent = text;
      button.onclick = onClick;
      where(button);
      return button;
    }
    pageButton("add", "+ Add a question", (b) => document.querySelector(".controls").append(b), () => openEditor("")).className = "add";
    pageButton("edit", "Edit", (b) => document.getElementById("share").before(b), () => openEditor(location.hash.slice(3)));
    $("connect").onclick = () => connect(wanted);
    $("forget").onclick = () => {
      token = "";
      try { localStorage.removeItem(TOKEN); } catch (e) {}
      $("form").disabled = true;
      say("Token removed from this browser.");
    };
    $("pick").onchange = () => {
      if (dirty) { dirty = false; $("pick").value = current; return say("Unsaved changes. Pick again to discard them."); }
      show($("pick").value); say("");
    };
    for (const id of ["topic", "question", "answer"]) $(id).addEventListener("input", () => { dirty = true; });
    $("answer").addEventListener("input", preview);
    $("file").onchange = async () => { const files = [...$("file").files]; $("file").value = ""; await addPhotos(files); };
    $("answer").addEventListener("paste", (e) => {
      const files = [...e.clipboardData.files];
      if (files.length) { e.preventDefault(); addPhotos(files); }
    });
    dialog.addEventListener("dragover", (e) => e.preventDefault());
    dialog.addEventListener("drop", (e) => { e.preventDefault(); addPhotos([...e.dataTransfer.files]); });
    dialog.addEventListener("keydown", (e) => e.stopPropagation());
    $("close").onclick = () => {
      if (dirty) { dirty = false; return say("Unsaved changes. Press Close again to discard them."); }
      dialog.close();
      if (!changed) return;
      changed = false;
      questions.splice(0, questions.length, ...list);
      if (location.hash.startsWith("#q/") && !questions.some((q) => "#q/" + q.id === location.hash)) location.hash = "";
      else { route(); showPhotos(); }
    };
    dialog.addEventListener("cancel", (e) => { e.preventDefault(); if (!$("all").disabled) $("close").click(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
