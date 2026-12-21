// Each entry is a standard CodeTales post. The list runs from newest to oldest.
export default [
  {
    _id: "6b28b843b23504cd529778f9",
    publishedAt: "2026-12-14T10:00:00.000Z",
    title: "Why You Have Full Wi-Fi Bars but No Internet",
    category: "Technology",
    image: "/covers/wifi.svg",
    subTitle: "Three quick checks to find out why a page won’t load, even when the signal looks perfect.",
    description: `
<p>It’s 8:55. Your online class starts in five minutes. The Wi-Fi icon is full, but the link in your class group has been spinning for a minute. You walk closer to the router. Still spinning.</p>
<p>Here’s what those bars actually tell you. They show how strong the wireless signal is between your device and a nearby Wi-Fi access point, often part of your router. The router still needs a working connection to the wider internet.</p>
<p>Think of a lift in your building. It can take you straight down to the ground floor even when the road outside is closed. Moving closer to the lift won’t clear the road.</p>
<h2>Try three small checks</h2>
<ol>
<li><strong>Open a different website.</strong> Pick a page you haven’t visited today. If it loads, the class link or that particular service may be the problem. Ask a classmate whether the link works for them.</li>
<li><strong>Check another device on the same Wi-Fi.</strong> If a laptop can open fresh pages and your phone can’t, try switching Wi-Fi off and back on on your phone. When testing on a second phone, turn off mobile data briefly so it can’t quietly take over.</li>
<li><strong>Look for a sign-in page.</strong> On a campus or at a café, joining the network sometimes gets you only halfway there. Open your Wi-Fi settings and look for a sign-in prompt for the network you joined.</li>
</ol>
<h2>What if nothing loads anywhere?</h2>
<p>If several devices fail on the same network, ask whether there’s an outage. At home, check with your internet provider. In a hostel, ask the person who manages the network. You can give them something more useful than “the Wi-Fi is bad.”</p>
<blockquote>“Both my phone and laptop connect to Wi-Fi. Neither can open any websites. The same pages work on mobile data.”</blockquote>
<p>And if it’s already 8:59? If your data plan allows it, join the class on mobile data. You can investigate the router after attendance.</p>
<p><a href="https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows">More troubleshooting steps for Windows from Microsoft</a></p>`,
  },
  {
    _id: "6b28b843b23504cd529778f8",
    publishedAt: "2026-09-18T10:00:00.000Z",
    title: "How to Get a Plan Out of the Group Chat",
    category: "Lifestyle",
    image: "/covers/chai.svg",
    subTitle: "A message you can send today to turn “we should meet soon” into chai on Saturday.",
    description: `
<p>Someone sends an old college photo. Three people reply with laughing emojis. Somebody says, “We really need to meet.” Everyone agrees. By Thursday, the chat is back to cricket scores and birthday wishes.</p>
<p>Scroll up and see if you can find the moment the plan disappeared. Often, it’s right after someone asked, “So when is everyone free?”</p>
<h2>Give people something they can answer</h2>
<p>That one question asks six people to check their calendars, guess everyone else’s plans and suggest a place. Try sending a small invitation instead.</p>
<blockquote>“I’m going for chai at the stall opposite the college gate this Saturday, 5 to 6 pm. Anyone want to join? Send a ☕ by Friday evening so I know who to look for.”</blockquote>
<p>There’s a time, a meeting point and a way to say yes. The end time matters too. A friend with dinner plans can tell straight away whether they can make it.</p>
<h2>Make the first version easy to keep</h2>
<p>Suppose one person wants a movie, another wants dinner and a third is trying to spend less this month. Keep the chai plan. People who want to stay longer can decide what to do afterwards.</p>
<p>If nobody can make Saturday, ask one friend to choose between two times that work for you. Once you both agree, share the new time with the group. If the whole point is to see someone visiting from another city, start with that person’s schedule.</p>
<h2>Send one last useful message</h2>
<p>On the day, share the location pin and a detail that makes you easy to spot. “We’re at the table near the blue shutter” is especially helpful when there are three tea stalls opposite the same gate.</p>
<p>Two friends catching up for an hour still counts. You can even take a photo for the next time the group chat gets nostalgic.</p>`,
  },
  {
    _id: "6b28b843b23504cd529778f7",
    publishedAt: "2026-06-06T10:00:00.000Z",
    title: "What Is an API? You Just Used One",
    category: "Technology",
    image: "/covers/api.svg",
    subTitle: "Follow a single tap from the CodeTales homepage to the article on your screen.",
    description: `
<p>When you opened this post, your browser asked CodeTales for a story. The server sent back its title, cover image address and the words you’re reading right now. How did the two sides know what to ask for and what to send back?</p>
<p>They used an <strong>API</strong>. The letters stand for <strong>Application Programming Interface</strong>. In plain language, it’s an agreed way for one piece of software to use another.</p>
<h2>Start with the homepage</h2>
<p>Imagine you’re building CodeTales. You need a list of published posts. You could put every title directly into the page, but then someone would have to change the page every time a writer publishes something.</p>
<p>Instead, the browser can ask the server for the latest list. Here’s the actual request CodeTales uses, shortened to the part that matters.</p>
<pre>GET /api/blog/all</pre>
<p><strong>GET</strong> means “I’d like to read something.” The path <strong>/api/blog/all</strong> tells the server which collection to return. On this site, the public list contains published posts. Drafts stay out of it.</p>
<h2>What comes back?</h2>
<p>The server returns structured data. Here’s a tiny example with most of the fields left out.</p>
<pre>{
  "success": true,
  "blogs": [
    {
      "title": "What Is an API? You Just Used One",
      "category": "Technology"
    }
  ]
}</pre>
<p>This format is called JSON. Read each pair from left to right. The field named <strong>category</strong> has the value <strong>Technology</strong>. The browser can put that word in a blue label and turn the title into a link.</p>
<h2>Try it without writing code</h2>
<p>Open the <a href="https://code-tales-server.vercel.app/api/blog/all">public CodeTales feed</a> and use Find to look for the title of this post. You may see a lot of text. Finding one familiar phrase is enough.</p>
<p>Now come back to the homepage. That tidy row of cards and the long page of data contain the same stories. The API supplies the information, and the website decides how it looks.</p>
<p><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction">Explore web APIs with MDN</a></p>`,
  },
  {
    _id: "6b28b843b23504cd529778f6",
    publishedAt: "2026-03-15T10:00:00.000Z",
    title: "How to Pick Up a Hobby You Dropped",
    category: "Lifestyle",
    image: "/covers/sketchbook.svg",
    subTitle: "A way back into drawing, playing music or reading when you’ve been away for months.",
    description: `
<p>You find a sketchbook while looking for a charger. On the first page there’s a surprisingly good drawing of a shoe. On the second, half a bicycle. The next forty pages are blank.</p>
<p>You’d quite like to draw again. Then you look at the shoe and wonder if you can still do that.</p>
<h2>Give yourself a very small subject</h2>
<p>Put a cup on the table and set a timer for ten minutes. Draw the outline once. Turn the cup so the handle points away from you, then draw it again. If you still have time, try drawing the shadow instead of the cup.</p>
<p>At the end, circle one detail you like. Maybe the second handle looks right. Write a tiny note beside it. “I drew the hole in the handle first.” That’s a useful thing to know next time you sit down.</p>
<h2>Borrow the same idea for your hobby</h2>
<ul>
<li><strong>Guitar</strong> — Choose two chords from a song you used to play. Switch between them slowly for one verse. Humming the rest is allowed.</li>
<li><strong>Reading</strong> — Find a chapter you remember loving. Read a few pages. You’re allowed to leave the bookmark halfway through that other book.</li>
<li><strong>Photography</strong> — Take three photos of the view from one window. Try a wide shot, one small detail and a reflection in the glass.</li>
</ul>
<h2>Leave a clue for next time</h2>
<p>Before you put everything away, choose the next thing you want to try. Leave a pencil on the page with a note that says “Draw the spoon in the cup.” Put the guitar pick beside the two chord names.</p>
<p>Next time you have a spare ten minutes, the first decision is already made. And that half-finished bicycle can wait as long as it needs to.</p>`,
  },
  {
    _id: "6b28b843b23504cd529778f5",
    publishedAt: "2025-12-27T10:00:00.000Z",
    title: "Why Photos Look Blurry After You Send Them",
    category: "Technology",
    image: "/covers/photo.svg",
    subTitle: "A simple experiment with a photo of a timetable explains where the tiny details go.",
    description: `
<p>You take a photo of the exam timetable on the noticeboard. You can clearly read “Room 208” in your gallery. A minute after you send it to the class group, someone asks, “Is that 203 or 208?”</p>
<p>Before blaming the camera, compare the original with the downloaded copy. A messaging app may have changed the picture to make it quicker to send.</p>
<h2>Two different ways a picture gets smaller</h2>
<p><strong>Resizing</strong> changes how many tiny dots, or pixels, make up the image. A photo that’s 4,000 pixels wide and 3,000 pixels tall contains 12 million pixels. Shrink both dimensions by half and you’re left with 2,000 × 1,500, or 3 million pixels. That’s a quarter of the original number.</p>
<p><strong>Compression</strong> changes how the image is stored. Some methods keep every detail. Others, such as typical JPEG compression, save space by leaving out some information. A blue sky might still look lovely while the edges of small black letters start to look fuzzy. The width and height can stay exactly the same.</p>
<h2>Try a comparison with your own phone</h2>
<ol>
<li>Write a few small numbers on paper and take a well-lit photo. Keep the original.</li>
<li>Send the photo to yourself or a friend using your usual chat app. If the app offers an original-file option, send a second copy that way.</li>
<li>Download both copies fully. A chat preview can be softer than the actual file.</li>
<li>Open the image details. Compare the pixel dimensions and file sizes, then zoom in on the same number in each copy.</li>
</ol>
<p>Smaller dimensions show that the picture was resized. A smaller file with the same dimensions could have been compressed differently. File size alone can’t tell you how good the photo looks.</p>
<h2>For the next timetable</h2>
<p>Send the full noticeboard photo for context and a close-up of the rows your friends actually need. If everyone only needs one room number, type “Room 208” in the message too.</p>
<p><a href="https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#jpeg_joint_photographic_experts_group_image">More about JPEG and image formats from MDN</a></p>`,
  },
  {
    _id: "6b28b843b23504cd529778f4",
    publishedAt: "2025-10-12T10:00:00.000Z",
    title: "A 15-Minute Sunday Reset for Busy Weeks",
    category: "Lifestyle",
    image: "/covers/sunday.svg",
    subTitle: "One sheet of paper, three short tasks and a little less rushing on Monday morning.",
    description: `
<p>It’s Monday morning. Your laptop is at 9%, the assignment is somewhere in Downloads and the bus is due in seven minutes. Which of those problems could you have solved while waiting for Sunday evening’s chai?</p>
<p>Try this once with a piece of paper and a 15-minute timer. Start with the part of Monday that usually goes wrong.</p>
<h2>Minutes 1 to 5 — Find the fixed points</h2>
<p>Check your calendar, class group or work messages for things that have a definite time. Write down only the ones that affect tomorrow. Include where you need to be and what you need to bring.</p>
<blockquote>9 am — Lab in Block B. Bring the signed record.<br>1 pm — Project meeting in the library. Bring the laptop.<br>5 pm — Submit the report as a PDF.</blockquote>
<p>Now check for anything you need from somebody else. If the report is missing a teammate’s chart, send a short message while you remember.</p>
<h2>Minutes 6 to 10 — Remove one morning scramble</h2>
<p>Pick the thing you’re most likely to hunt for tomorrow. Put the record in your bag. If it’s a digital file, open it now, check that it’s the right version and give it a name you can find again. “Project report December” is easier to recognise than “final_final_3”.</p>
<h2>Minutes 11 to 15 — Choose where to begin</h2>
<p>Write one instruction for the first free half-hour of your day. “Work on report” still leaves you deciding what to do. “Add the chart to page three and check the labels” gives you a place to start.</p>
<p>Leave the paper somewhere you’ll see it in the morning. When the timer rings, stop. The laundry and the rest of the week can have their own turn.</p>
<p>Only have two minutes tonight? Put the one thing you absolutely need tomorrow beside your keys. That alone might save you a trip back upstairs.</p>`,
  },
];
