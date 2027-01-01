/* Playground projects. Placeholders for now: each one gets a generated cover until real images arrive.
   Same fields as the old Passion projects list: title, line, kind (and later img, href). */
var PLAY = [
  { title: "Salo Salo Events", kind: "Vibe-coded web app", cover: "salo", href: "https://salosaloevents.com",
    video: { sound: true, src: "images/playground/salo-salo-events-demo-v4.mp4", poster: "images/playground/salo-salo-events-demo-v4-poster.webp", alt: "Salo Salo Events demo: searching for caterers in Batangas, saving favourites, and a supplier page with photos, prices and packages" },
    line: "A directory of party and event suppliers in Metro Manila, Cavite, Laguna and Batangas, with prices shown upfront.",
    status: "Waitlist open, launching early 2027", tools: "Next.js, Supabase, Netlify, Claude Code", year: "2026",
    concept: ["Salo Salo Events is one place to find suppliers for every kind of Filipino celebration, not just weddings. Families planning a debut, binyag, birthday or wedding can browse caterers, cake makers, hosts, photobooths, stylists and venues by category and province, see prices and packages upfront, and send an inquiry straight from a listing."],
    why: ["Finding a supplier for a family celebration usually means asking around in Facebook groups and messaging one supplier after another just to learn what they charge. I wanted a single directory where the prices are visible from the start, and where small local suppliers can be found for free."],
    features: ["Families browse suppliers by category and by province, and every listing shows prices, packages and photos up front. An inquiry goes to the supplier in a couple of taps. Suppliers sign in with Facebook or Google, claim their profile and keep it up to date, and the basic listing stays free. Until launch, suppliers join through a waitlist on the coming soon page."],
    direction: ["The look is warm and homey, built on cream, terracotta and mustard, so it feels closer to a family gathering than a corporate marketplace. It's designed phone first, because most families will arrive from Facebook on their phones, and the listings put the price and the inquiry button where a thumb can reach them."],
    reflection: ["I'm building it on my own with Claude Code, one feature per session: the waitlist, the directory, inquiries, supplier accounts, and next the admin pages. Designing and shipping in the same sitting has changed how I prototype. The real test comes in early 2027, when families start using it."] },
  { title: "AI Characters", kind: "AI experiment", cover: "img", coverSrc: "images/playground/ai-characters-cover.webp",
    coverAlt: "Joy, Nana and Yumi Volkova, three AI influencer characters made with Higgsfield",
    gallery: [{ src: "images/playground/ai-characters-yumi.webp", alt: "Yumi Volkova, an AI character made with Higgsfield" },
              { src: "images/playground/ai-characters-nana.webp", alt: "Nana, an AI character made with Higgsfield" },
              { src: "images/playground/ai-characters-joy.webp", alt: "Joy, an AI character made with Higgsfield" }],
    line: "A small cast of AI influencers, each with a fixed face, a personality and a content niche.",
    status: "Ongoing", tools: "Higgsfield, Claude, Meta Insights",
    sections: [
      { t: "Concept", body: ["A small cast of AI influencers, each with a fixed face, a personality and a content niche. They're built to test whether synthetic characters can grow a real audience on Instagram and Facebook."] },
      { t: "Why I Built It", body: ["I wanted to learn AI image and video generation end to end. That meant designing the characters, keeping their faces consistent, writing scripts and testing what audiences respond to."] },
      { t: "Meet the Characters", gallery: true, list: [
        "Yumi Volkova: a fashion and dating-advice creator with a warm, witty voice. Her content covers outfit checks, first-date looks and \u201cAsk Yumi\u201d relationship tips.",
        "Nana: a tech and gadget creator who makes VR, XR glasses, EVs and robots feel fun and easy to understand.",
        "Joy: a relatable mom creator sharing gentle-parenting moments and chaotic home-life humor with her husband Matt and their toddler."] },
      { t: "Sample Reels", body: ["Short vertical clips made for Instagram and Facebook Reels."],
        reels: [{ src: "images/playground/ai-characters-yumi-reel.mp4", poster: "images/playground/ai-characters-yumi-reel-poster.webp", label: "Yumi \u00b7 Putting on lipstick", alt: "Yumi Volkova putting on lipstick and smiling at the camera, an AI-generated reel" },
                { src: "images/playground/ai-characters-nana-reel.mp4", poster: "images/playground/ai-characters-nana-reel-poster.webp", label: "Nana \u00b7 Birthday blow", alt: "Nana leaning out of a white car in front of glass towers to blow out the candles on a birthday cake, ending on the words Hello 80, an AI-generated reel" },
                { src: "images/playground/ai-characters-joy-reel.mp4", poster: "images/playground/ai-characters-joy-reel-poster.webp", label: "Joy \u00b7 Being a mom in 2026", alt: "Joy in her kitchen working through a growing list of mom goals: cook healthy food, raise good humans, stay fit, be a loving wife, make money, have a social life, ending on the floor with her laptop, an AI-generated reel" }] },
      { t: "Character Sheets & Prompts", body: ["Each character starts with a locked-face reference and a written character sheet covering face, hair, style, personality and voice. Every image and reel prompt reuses the same face description, so the character stays identical across outfits, locations and scenes."],
        download: { href: "downloads/ai-characters-prompts.pdf", label: "Download the character prompts (PDF)" },
        media: [{ src: "images/playground/ai-characters-yumi-sheet.webp", alt: "Yumi Volkova master sheet: close-up portrait, full body front and full body back" },
                { src: "images/playground/ai-characters-nana-sheet.webp", alt: "Nana master sheet: close-up portrait, full body front and full body back" },
                { src: "images/playground/ai-characters-joy-sheet.webp", alt: "Joy master sheet: close-up portrait, full body front and full body back" }] },
      { t: "Tools I Used", body: ["Higgsfield (Seedream 5 Pro, Soul, Genjutsu and video models) for images and reels, Claude for scripts, prompts and analytics, and Meta Insights for performance data."] },
      { t: "Design Direction", body: ["Each character has her own visual world. Yumi gets soft, editorial and romantic. Nana gets clean, futuristic and city-lit. Joy gets warm, cozy and lived-in. The aim is photorealistic, phone-camera content that feels native to the feed rather than obviously AI."] },
      { t: "Results & Reflection", body: ["Comparing the characters' insights showed which personalities and formats earn the most reach and saves. The biggest lesson was that face consistency and a clear niche matter more than visual polish.",
        "What keeps a character consistent: one locked-face reference image used in every generation, the same written face description pasted word for word into every prompt, and a master sheet that fixes the outfit from the front and back. What makes it look real: describing real skin (pores, freckles, fine lines), soft natural light and a real lens, asking for candid phone-camera framing, and a negative list that rules out airbrushed skin, heavy makeup and changes to the face. For video I start from an approved still of the character rather than from text, so the face carries over into the reel."] }] },
  { title: "Monee", kind: "Mobile app concept", cover: "img", coverSrc: "images/playground/monee-cover.webp",
    coverAlt: "Monee, a mobile app concept that helps kids learn the value of money, with its yellow monster mascot and sign-up, home and account screens",
    gallery: [{ src: "images/playground/monee-welcome.webp", alt: "Monee welcome screen with two monster characters and the sign-in form" },
              { src: "images/playground/monee-tasks.webp", alt: "Monee kids app My Tasks screen with chores that earn money and badges" },
              { src: "images/playground/monee-home.webp", alt: "Monee parents app home screen with the children list and recent activities" }],
    line: "A prepaid card and app that helps kids aged 6 to 12 learn the value of money, with parents in full control.",
    status: "Concept", tools: "Figma",
    sections: [
      { t: "Concept", body: ["Monee is a prepaid card and app that works like a debit card for kids. Children can send and receive money online, and withdraw or deposit cash at an ATM. The goal was a secure product that helps parents teach their kids about finances and the value of money."] },
      { t: "The Challenge", body: ["Teaching young kids to use money wisely isn\u2019t easy for any parent. Kids need a reason to care, so the app had to keep them motivated while giving parents the control and security they expect from a bank card."] },
      { t: "Research", body: ["I started with desk research on digital payments and kids\u2019 banking, then interviewed parents about money and their children."],
        stats: [{ h: "Desk research", items: [
                  { n: "$4.57", u: "trillion", t: "Total transaction value in digital payments.", s: "Source: Statista", v: { k: "card" } },
                  { n: "6", u: "years old", t: "The age a child can open a bank account.", s: "Source: moneysavingexpert.com", v: { k: "age", at: 6, label: "age 6" } },
                  { n: "47%", t: "Of children aged 6 to 12 own a mobile phone.", s: "Source: independent.co.uk", v: { k: "waffle", v: 47 } }] },
                { h: "Parent interviews", items: [
                  { n: "80%", u: "of parents", t: "Are comfortable with their children owning a bank account and card.", v: { k: "ring", v: 80 } },
                  { n: "100%", u: "of parents", t: "Consider teaching children about money and financial responsibility.", v: { k: "ring", v: 100 } },
                  { n: "6\u20138", u: "years old", t: "The age most parents think children should start learning about personal finance.", v: { k: "age", from: 6, to: 8, label: "ages 6 to 8" } }] }] },
      { t: "Who It\u2019s For", body: ["Two personas guided the design: a parent who wants control and a child who wants rewards."],
        personas: [{ name: "Mia", role: "The parent", img: "images/playground/monee-persona-mia.webp", alt: "Mia, the parent persona",
                     rows: [["Goals", "Her son learns the value of money while she stays in full control."],
                            ["Motivation", "If he learns to value money now, he\u2019ll grow into a financially responsible adult."],
                            ["Challenges", "Keeping him motivated to save and spend wisely."],
                            ["Concerns", "The security features of the app."]] },
                   { name: "Alex", role: "The child", img: "images/playground/monee-persona-alex.webp", alt: "Alex\u2019s monster avatar from the Monee app",
                     rows: [["Goals", "Earn money to get the prize he wants."],
                            ["Motivation", "Winning the prizes he\u2019s asked his parents for."],
                            ["Challenges", "Finishing the chores his parents set up for him."],
                            ["Feelings", "Loves buying toys and playing on his phone."]] }] },
      { t: "The Solution", body: ["Kids earn rewards and badges for completing tasks, and parents manage their children\u2019s spending from their own app. Getting started takes five steps:"],
        list: ["Enroll: open an account for your child on the bank\u2019s website.",
               "Submit requirements: prepare the child\u2019s valid ID or birth certificate.",
               "Wait for approval: the approval arrives by email.",
               "Receive the card: it\u2019s delivered to your door in less than 5 days.",
               "Download Monee: register with your mobile number and account details."] },
      { t: "Parents App", body: ["With a few taps, parents can follow their children\u2019s activity, transfer money, add tasks and edit spending limits. Tasks can match each child\u2019s development path, because every child is different. For security, an OTP code goes to the registered mobile number at sign in."],
        media: [{ src: "images/playground/monee-parents-app.webp", alt: "Four Monee parents app screens: welcome and sign in, OTP verification, home with the children list and recent activities, and a child\u2019s account with balance, savings goal and recent transactions" }] },
      { t: "Kids App", body: ["Kids complete tasks to earn points and money, like cleaning their room or watching a banking basics video. Unlocking levels opens new features in the app, so learning feels like a game. A finished task waits for a parent\u2019s approval before the reward is paid."],
        media: [{ src: "images/playground/monee-kids-app.webp", alt: "Two Monee kids app screens: My Tasks with chores that earn money and badges, and a Way to go celebration after a task is completed" }] },
      { t: "Branding", body: ["A yellow one-eyed monster is the Monee mascot, joined by a cast of friendly characters that appear across the app. The palette is bright and playful: Eggplant, Plum, Teal, Tangerine, Blue, Punch and Gold, with a hand-drawn display face for headings."],
        media: [{ src: "images/playground/monee-branding.webp", alt: "Monee branding board: the yellow monster mascot and wordmark, seven colour swatches (Teal, Plum, Blue, Punch, Eggplant, Tangerine, Gold) and three supporting characters" }] },
      { t: "Design Process", body: ["I worked in four stages: understand, ideate, wireframe and prototype. Research and personas fed the user flows for both apps, from onboarding and sign in to tasks, wallet, wishlists, reports and sending money. Then came paper sketches, low-fi wireframes and the high-fi screens."],
        media: [{ src: "images/playground/monee-hifi-screens.webp", alt: "Monee high-fi screens on phone mockups: sign up, parent phone number, My Tasks and completed tasks" }] },
      { t: "If I Had More Time", list: ["A live tracking map.",
               "Customised card and app appearance.",
               "More wallet categories: emergency, investment and travel funds."] }] },
  { title: "Wolf in halftone", kind: "3D · WebGL", line: "Placeholder for a low-poly character study." },
  { title: "Signal garden", kind: "Generative", line: "Placeholder for a generative pattern experiment." },
  { title: "Pocket synth", kind: "Vibe-coded app", line: "Placeholder for a small browser instrument." },
  { title: "Night shift", kind: "3D modeling", line: "Placeholder for a moody room render." },
  { title: "Type in motion", kind: "Motion", line: "Placeholder for a kinetic type sketch." },
  { title: "Paper planets", kind: "Illustration", line: "Placeholder for a soft-shaded illustration set." },
  { title: "Glitch mirror", kind: "Webcam toy", line: "Placeholder for a camera filter prototype." },
  { title: "Mono icons", kind: "Icon set", line: "Placeholder for a monoline icon family." },
  { title: "Tiny towns", kind: "3D modeling", line: "Placeholder for isometric building studies." },
  { title: "Prompt deck", kind: "AI prototype", line: "Placeholder for an AI-assisted brainstorming tool." },
  { title: "Grid lab", kind: "Layout study", line: "Placeholder for editorial grid explorations." },
  { title: "Pixel pets", kind: "Character design", line: "Placeholder for a set of pixel characters." }
];
/* cover for experiment i at any size and shape: drawn on a 480x300 design grid, fitted without stretching */
var PAL = [["#5400D2", "#8B5CF6"], ["#1B1B2E", "#5F77FF"], ["#E1275B", "#5400D2"], ["#0F0F14", "#2A2A3A"], ["#5F77FF", "#B7C4FF"], ["#16161C", "#8B5CF6"],
             ["#2B0A57", "#E1275B"], ["#101018", "#3B3B52"], ["#8B5CF6", "#F0EAFF"], ["#0B1A2E", "#5F77FF"], ["#1A1A1A", "#4A4A4A"], ["#3A0CA3", "#5F77FF"]];
function makeCover(i, w, h) {
  var c = document.createElement("canvas"); c.width = w || 480; c.height = h || 300; var g = c.getContext("2d"), p = PLAY[i];
  var ar = c.width / c.height;
  /* real images: wide cards use the cover, square and tall cards use one of the gallery portraits (top-anchored so faces stay in) */
  if (p && p.cover === "img") { var tall = ar < 1.2 && p.gallery && p.gallery.length; return imgCover(c, g, tall ? p.gallery[(ar < .9 ? 2 : 1) % p.gallery.length].src : p.coverSrc, tall ? .18 : .5); }
  /* logo covers: brand colour fills the card, the 480x300 design is fitted inside so the logo never crops or stretches */
  if (p && p.cover === "salo") { g.fillStyle = "#b8532f"; g.fillRect(0, 0, c.width, c.height); var k0 = Math.min(c.width / 480, c.height / 300); g.translate((c.width - 480 * k0) / 2, (c.height - 300 * k0) / 2); g.scale(k0, k0); return saloCover(c, g); }
  /* generated covers: the 480x300 design scaled evenly to cover the card (no stretching) */
  var k1 = Math.max(c.width / 480, c.height / 300); g.translate((c.width - 480 * k1) / 2, (c.height - 300 * k1) / 2); g.scale(k1, k1);
  var sd = 97 + i * 131; function R() { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; }
    var pal = PAL[i % PAL.length], gr = g.createLinearGradient(0, 0, 480, 300); gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
    g.fillStyle = gr; g.fillRect(0, 0, 480, 300);
    var k = i % 4; g.save();
    if (k === 0) { /* low-poly shards */
      for (var n = 0; n < 26; n++) { g.globalAlpha = .12 + R() * .35; g.fillStyle = R() < .5 ? "#fff" : pal[0]; g.beginPath();
        var x = R() * 480, y = R() * 300; g.moveTo(x, y); g.lineTo(x + (R() - .5) * 220, y + (R() - .5) * 160); g.lineTo(x + (R() - .5) * 220, y + (R() - .5) * 160); g.fill(); }
    } else if (k === 1) { /* halftone sphere */
      for (var yy = 8; yy < 300; yy += 14) for (var xx = 8; xx < 480; xx += 14) {
        var d = Math.hypot(xx - 240, yy - 150) / 130, r = Math.max(0, (1 - d) * 6.2); if (r > .2) { g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fill(); } }
    } else if (k === 2) { /* rings */
      g.strokeStyle = "rgba(255,255,255,.55)"; for (var q = 0; q < 9; q++) { g.lineWidth = 1 + q % 3; g.beginPath(); g.arc(240 + (R() - .5) * 60, 150, 20 + q * 16, 0, 7); g.stroke(); }
    } else { /* blocks */
      for (var b = 0; b < 40; b++) { g.globalAlpha = .15 + R() * .6; g.fillStyle = R() < .3 ? "#fff" : pal[1]; var s = 12 * (1 + Math.floor(R() * 4)); g.fillRect(Math.floor(R() * 40) * 12, Math.floor(R() * 25) * 12, s, s); }
    }
    g.restore();
    return c;
}

/* Salo Salo Events cover: the brand terracotta (#b8532f, from the site's theme) with the logo in white (paths from the site's Logo component, viewBox 197.19 x 64.25) */
var SALO_LOGO = ["M46.67,26.21c.92-.41,1.34-.92,1.54-1.54,0-.31.93-1.34,2.88-3.39,4.32-4.52,5.76-6.27,7.09-8.84.62-1.44,1.03-2.67,1.03-3.7,0-2.67-2.26-4.11-6.48-4.11-6.17,0-16.65,3.19-27.24,8.43-9.56,4.73-15.21,9.05-16.24,12.44-.1.41-.21.92-.21,1.23,0,2.67,2.78,4.62,8.02,5.65,1.95.41,3.7.72,7.71,1.13,7.61.93,10.9,1.75,13.26,3.08,1.54.92,2.36,2.16,2.36,3.7,0,2.16-1.75,4.73-5.14,7.61-6.48,5.55-16.24,10.18-24.67,11.72-1.44.2-2.78.41-3.91.41-1.34,0-2.36-.21-2.98-.62-.41-.31-.51-.51-.51-1.13,0-1.23,1.23-3.6,2.67-5.34,1.13-1.23,1.23-1.64.92-2.37-.41-.92-1.64-1.03-2.67-.31-1.23.92-3.6,5.14-4.01,6.99-.1.41-.1.72-.1,1.13,0,2.26,1.44,3.8,4.01,4.52.62.1,1.54.21,2.67.21s2.26-.1,3.19-.21c6.48-1.03,13.98-3.8,20.46-7.71,8.63-5.14,13.26-10.38,13.26-15.01,0-.92-.21-1.85-.62-2.78-1.03-2.26-3.19-3.8-6.78-4.93-2.36-.82-4.73-1.23-10.79-2.06-5.76-.72-7.81-1.03-9.66-1.54-2.36-.72-3.39-1.34-3.39-2.26,0-.72.62-1.54,1.85-2.78,3.19-3.08,9.77-6.89,17.78-10.38,8.53-3.6,16.24-5.76,20.76-5.76.92,0,1.75.1,2.36.31.31,0,.72.21.82.41.2.31.2.41,0,1.23-.41,1.44-1.64,3.49-3.6,5.76-.51.62-2.47,2.67-4.32,4.73-1.85,2.06-3.5,3.91-3.7,4.11-.41.93,0,1.95.93,2.16.51.21.72.21,1.44-.21Z", "M73.59,38.08c0-1.11.28-2.22.83-3.88.83-2.77,1.85-4.9,4.07-8.87,3.42-6.19,10.17-16.73,13.4-21.07,1.48-2.03,1.85-2.5,1.85-2.96,0-.55-.46-1.02-1.02-1.2-.18-.09-.28-.09-.37-.09-.37,0-.83.19-1.2.46-.19.18-1.39,1.76-2.77,3.6-1.39,1.85-3.42,4.44-4.53,5.73-1.11,1.39-3.42,4.16-5.17,6.38-9.15,11.18-13.59,16.27-16.17,18.3-.92.74-1.94,1.29-2.59,1.29-.46-.09-.55-.18-.55-.83,0-1.85,1.85-5.45,3.79-7.39.74-.74.83-.92.83-1.39,0-.74-.46-1.2-1.2-1.2-.46,0-.83.18-1.57.92l-.46.46-.18-.55c-.28-.74-1.2-1.57-2.03-1.76-.83-.28-1.57-.28-2.5-.09-3.23.83-6.38,3.33-8.6,6.47-1.57,2.4-2.4,4.53-2.4,6.1,0,.83.28,1.48.74,2.03.46.56,1.11.83,1.76.83.74,0,1.48-.28,2.31-.65,1.57-.83,2.68-1.76,4.99-4.16,1.2-1.2,2.13-2.03,2.13-1.85-.28.92-.37,1.76-.37,2.5,0,1.11.28,1.94.92,2.59.46.46.74.65,1.39.74.28.09.55.09.83.09,1.39,0,2.96-.65,4.62-1.94,1.94-1.66,5.17-5.18,9.8-10.63.92-1.11,1.76-2.03,1.76-2.03,0,0-.19.56-.55,1.2-2.13,3.88-3.7,7.76-4.34,10.54-.09.65-.19,1.48-.19,2.4,0,.83.09,1.66.19,2.03.37.83,1.02,1.85,1.76,2.22.92.65,1.94.28,2.31-.65.19-.55,0-.92-.74-1.66-.65-.65-.74-.83-.74-2.03ZM57.88,27.26c-.19.19-.92.92-1.66,1.76-3.6,4.07-5.45,5.82-7.02,6.75-.56.37-1.02.65-1.11.65-.19,0-.19-.09-.19-.28,0-.74,1.02-2.96,2.31-4.62,1.76-2.5,4.53-4.53,6.56-4.99.28,0,.46-.09.65-.09.74,0,1.02.37.46.83Z", "M104.22,26.06c-.28-.28-.46-.37-.83-.37-.46,0-1.2.19-2.59.65-2.5.74-4.81,1.39-5.73,1.48l-.74.09v-.55c0-1.76-1.39-3.33-3.51-3.79-.28-.09-1.11-.19-1.76-.19-3.33,0-6.56,1.85-7.21,3.88-.18.65-.37,1.02-1.11,1.85-2.5,2.59-4.16,5.55-4.34,7.49v.37c0,1.57,1.02,2.77,2.77,3.05.28.09.55.09.83.09,1.66,0,3.88-.74,6.01-1.94,2.77-1.57,4.99-3.79,7.21-6.93.09-.18.37-.28,1.29-.46,2.4-.28,7.86-1.85,9.15-2.5,1.02-.46,1.2-1.57.55-2.22ZM88.51,32.53c-.65.74-1.76,1.66-2.4,2.13-1.2,1.02-3.33,2.13-4.53,2.4-.92.28-2.03.28-2.31,0v-.28c0-.74,1.02-2.59,2.4-4.44.46-.65,1.02-1.39,1.29-1.57.19-.28.28-.37.46-.28.09,0,.19,0,.37.09.92.37,1.76.46,3.88.55l2.13.09-1.29,1.29ZM91.37,28.19c-.09.09-.46.19-2.31.19h-.83c-1.76,0-2.4-.09-2.5-.19-.19-.18,1.2-1.29,2.03-1.76.37-.18.92-.28,1.39-.28.83,0,1.66.28,2.03.65.37.28.46.92.19,1.39Z", "M134.74,41.33c0-.92-.21-1.85-.62-2.78-1.03-2.26-3.19-3.8-6.78-4.93-2.36-.82-4.73-1.23-10.79-2.06-5.76-.72-7.81-1.03-9.66-1.54-2.36-.72-3.39-1.34-3.39-2.26,0-.72.62-1.54,1.85-2.78,3.19-3.08,9.77-6.89,17.78-10.38,8.53-3.6,16.24-5.76,20.76-5.76.92,0,1.75.1,2.36.31.31,0,.72.21.82.41.2.31.2.41,0,1.23-.41,1.44-1.64,3.49-3.6,5.76-.51.62-2.47,2.67-4.32,4.73-1.85,2.06-3.5,3.91-3.7,4.11-.41.93,0,1.95.93,2.16.51.21.72.21,1.44-.21.92-.41,1.34-.92,1.54-1.54,0-.31.93-1.34,2.88-3.39,4.32-4.52,5.76-6.27,7.09-8.84.62-1.44,1.03-2.67,1.03-3.7,0-2.67-2.26-4.11-6.48-4.11-6.17,0-16.65,3.19-27.24,8.43-9.56,4.73-15.21,9.05-16.24,12.44-.1.41-.21.92-.21,1.23,0,2.67,2.78,4.62,8.02,5.65,1.95.41,3.7.72,7.71,1.13,7.61.93,10.9,1.75,13.26,3.08,1.54.92,2.36,2.16,2.36,3.7,0,.96-.37,2.01-1.05,3.12-.85,1.39-2.21,2.89-4.09,4.49-4.46,3.82-10.48,7.21-16.55,9.45-2.74,1.01-5.49,1.79-8.12,2.27-1.44.2-2.78.41-3.91.41-1.34,0-2.36-.21-2.98-.62-.41-.31-.51-.51-.51-1.13,0-1.23,1.23-3.6,2.67-5.35,1.13-1.23,1.23-1.64.92-2.36-.41-.92-1.64-1.03-2.67-.31-1.23.92-3.6,5.14-4.01,6.99-.1.41-.1.72-.1,1.13,0,2.26,1.44,3.8,4.01,4.52.62.1,1.54.21,2.67.21s2.26-.1,3.19-.21c4.21-.67,8.85-2.09,13.37-4.06h63.44c.54-1.52,1.07-3.04,1.57-4.56,1.2-3.65,2.48-7.29,3.91-10.87h-49.28c.47-1.1.71-2.18.71-3.22ZM167.68,53.69h1.46c-.07.66.42,1.16,1.31,1.16.79,0,1.45-.26,1.45-.88,0-1.29-3.61-.95-3.61-3.3,0-1.28,1.17-2.14,2.88-2.14s2.8.94,2.63,2.34h-1.42c.07-.69-.42-1.15-1.29-1.15-.75,0-1.27.34-1.27.88,0,1.37,3.58,1.06,3.58,3.31,0,1.32-1.29,2.12-3.02,2.12-1.64,0-2.88-.96-2.68-2.35ZM163.43,48.65h.87l.32-1.81h1.52l-.32,1.81h1.75l-.21,1.23h-1.77l-.71,4.02c-.09.54.08.77.71.77h.92l-.22,1.25h-1.19c-1.29,0-1.99-.54-1.74-2.02l.71-4.02h-.86l.21-1.23ZM155.48,48.65h1.5l-.14.84c.59-.61,1.46-.96,2.34-.96,1.7,0,2.8,1.07,2.44,3.1l-.77,4.29h-1.49l.73-4.06c.22-1.33-.37-2.02-1.46-2.02s-1.97.69-2.19,2.02v-.04l-.73,4.1h-1.5l1.28-7.27ZM150.49,48.53c2.07,0,3.28,1.44,2.92,3.55-.04.22-.11.46-.19.71h-5.55c-.15,1.23.61,1.98,1.73,1.98.92,0,1.52-.45,1.89-1.02h1.62c-.63,1.27-1.95,2.28-3.73,2.28-2.08,0-3.38-1.48-2.97-3.76.41-2.28,2.14-3.75,4.29-3.75ZM140.49,48.65l1.02,5.92,3.1-5.92h1.62l-4.05,7.27h-1.82l-1.48-7.27h1.61ZM138.23,46.74l-.21,1.17h-3.56l-.49,2.78h3.17l-.2,1.16h-3.17l-.51,2.89h3.56l-.21,1.17h-5.07l1.62-9.18h5.07Z", "M148.62,23.94c-3.23.83-6.38,3.33-8.6,6.47-1.57,2.4-2.4,4.53-2.4,6.1,0,.83.28,1.48.74,2.03.46.55,1.11.83,1.76.83.74,0,1.48-.28,2.31-.65,1.57-.83,2.68-1.76,4.99-4.16,1.2-1.2,2.13-2.03,2.13-1.85-.28.92-.37,1.76-.37,2.5,0,1.11.28,1.94.92,2.59.46.46.74.65,1.39.74.28.09.55.09.83.09,1.39,0,2.96-.65,4.62-1.94,1.94-1.66,5.17-5.18,9.8-10.63.92-1.11,1.76-2.03,1.76-2.03,0,0-.19.55-.55,1.2-2.13,3.88-3.7,7.76-4.34,10.54-.09.65-.18,1.48-.18,2.4,0,.83.09,1.66.18,2.03.37.83,1.02,1.85,1.76,2.22.92.65,1.94.28,2.31-.65.19-.55,0-.92-.74-1.66-.65-.65-.74-.83-.74-2.03,0-1.11.28-2.22.83-3.88.83-2.77,1.85-4.9,4.07-8.87,3.42-6.19,10.17-16.73,13.4-21.07,1.48-2.03,1.85-2.5,1.85-2.96,0-.55-.46-1.02-1.02-1.2-.19-.09-.28-.09-.37-.09-.37,0-.83.18-1.2.46-.19.18-1.39,1.76-2.77,3.6-1.39,1.85-3.42,4.44-4.53,5.73-1.11,1.39-3.42,4.16-5.17,6.38-9.15,11.18-13.59,16.27-16.17,18.3-.92.74-1.94,1.29-2.59,1.29-.46-.09-.56-.18-.56-.83,0-1.85,1.85-5.45,3.79-7.39.74-.74.83-.92.83-1.39,0-.74-.46-1.2-1.2-1.2-.46,0-.83.18-1.57.92l-.46.46-.19-.55c-.28-.74-1.2-1.57-2.03-1.76-.83-.28-1.57-.28-2.5-.09ZM150.47,27.26c-.19.19-.92.92-1.66,1.76-3.6,4.07-5.45,5.82-7.02,6.75-.56.37-1.02.65-1.11.65-.19,0-.19-.09-.19-.28,0-.74,1.02-2.96,2.31-4.62,1.76-2.5,4.53-4.53,6.56-4.99.28,0,.46-.09.65-.09.74,0,1.02.37.46.83Z", "M196.81,26.06c-.28-.28-.46-.37-.83-.37-.46,0-1.2.19-2.59.65-2.5.74-4.81,1.39-5.73,1.48l-.74.09v-.55c0-1.76-1.39-3.33-3.51-3.79-.28-.09-1.11-.18-1.76-.18-3.33,0-6.56,1.85-7.21,3.88-.19.65-.37,1.02-1.11,1.85-2.5,2.59-4.16,5.55-4.34,7.49v.37c0,1.57,1.02,2.77,2.77,3.05.28.09.55.09.83.09,1.66,0,3.88-.74,6.01-1.94,2.77-1.57,4.99-3.79,7.21-6.93.09-.18.37-.28,1.29-.46,2.4-.28,7.86-1.85,9.15-2.5,1.02-.46,1.2-1.57.55-2.22ZM181.1,32.53c-.65.74-1.76,1.66-2.4,2.13-1.2,1.02-3.33,2.13-4.53,2.4-.92.28-2.03.28-2.31,0v-.28c0-.74,1.02-2.59,2.4-4.44.46-.65,1.02-1.39,1.29-1.57.19-.28.28-.37.46-.28.09,0,.19,0,.37.09.92.37,1.76.46,3.88.55l2.13.09-1.29,1.29ZM183.97,28.19c-.09.09-.46.18-2.31.18h-.83c-1.76,0-2.4-.09-2.5-.18-.18-.19,1.2-1.29,2.03-1.76.37-.18.92-.28,1.39-.28.83,0,1.66.28,2.03.65.37.28.46.92.19,1.39Z", "M150.2,49.8c-1.04,0-2.01.71-2.34,1.91h4.04c.18-1.2-.58-1.91-1.7-1.91Z"];
function saloCover(c, g) {
  g.fillStyle = "#b8532f"; g.fillRect(0, 0, 480, 300);
  var w = 300, sc = w / 197.19, h = 64.25 * sc;
  g.save(); g.translate((480 - w) / 2, (300 - h) / 2); g.scale(sc, sc); g.fillStyle = "#ffffff";
  SALO_LOGO.forEach(function (d) { g.fill(new Path2D(d)); });
  g.restore();
  return c;
}

/* image cover: dark fill until the picture loads, then the picture drawn in place (cover-fit), so canvases already on the wall update themselves */
var COVER_IMGS = {};
function imgCover(c, g, src, fy) {
  g.fillStyle = "#141414"; g.fillRect(0, 0, c.width, c.height); if (fy == null) fy = .5;
  var im = COVER_IMGS[src]; if (!im) { im = COVER_IMGS[src] = new Image(); im.src = src; }
  function draw() { var s = Math.max(c.width / im.naturalWidth, c.height / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(im, (c.width - w) / 2, (c.height - h) * fy, w, h); }
  if (im.complete && im.naturalWidth) draw(); else im.addEventListener("load", draw);
  return c;
}
