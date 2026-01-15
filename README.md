# Pinterest-Style Image Gallery - The Real Deal

Look, I built this thing because I was tired of seeing overcomplicated gallery projects that nobody would actually use in real life. This is a proper Pinterest-inspired image gallery that actually works like you'd expect it to.

## What You're Getting 

Here's what this does - it's a clean image gallery that pulls real photos from Pexels and lays them out in that nice masonry style everyone loves. Click on any image and boom, you get a proper centered popup just like Unsplash does it. No page reloads, no nonsense.

The good stuff:

* Masonry layout that actually looks good on any screen size
* Categories that make sense and work smoothly
* Infinite scroll so you don't have to keep clicking "load more"
* Image popup that doesn't feel janky
* Works on your phone without breaking
* Built with just HTML, CSS, and JavaScript - no framework bloat

## How It Works

It's pretty straightforward. When you open it up, you see categories at the top. Click one, get images for that category. Scroll down, get more images automatically. Click an image, see it bigger. That's it.
The layout adjusts itself based on your screen - five columns on desktop, fewer on smaller screens. On mobile, the categories scroll sideways so you don't have to deal with a cramped mess.

## Getting It Running

Super easy:

1. Go grab a free API key from Pexels (takes like 2 minutes)
2. Open up the `js/app.js` file
3. Stick your API key where it says `YOUR_PEXELS_API_KEY`
4. Open `index.html` in your browser
5. Done

No installing stuff, no build process, no webpack config nightmares. Just open and use.

## What I Built It With

* Plain HTML for structure
* CSS for styling (no Tailwind, no Bootstrap)
* Vanilla JavaScript for the functionality
* Pexels API for images
* Inter font from Google Fonts
* Font Awesome icons

That's literally it. No dependencies to manage.

## Why I Made It This Way

I wanted something that felt professional but wasn't trying too hard. Clean design, neutral colors, focuses on the content. The kind of thing you could actually show a client or put in your portfolio without feeling embarrassed.
Everything's organized properly too - separate folders for CSS and JS, clean code that you can actually read and understand later.

## Mobile Friendly

Works great on phones. The grid adjusts, the categories scroll nicely, and the popup doesn't do weird things. Tested it myself on different screen sizes.

## What You Can Do With It

Use it for:

* Client projects that need an image gallery
* Your portfolio if you're a photographer or designer
* Learning how SPAs work without framework magic
* Starting point for something bigger
* Interview projects (it shows you know your stuff)

## Making It Your Own

Want to add features? Easy. The code's clean enough that you can add:

* Search bar
* Download buttons
* Favorites system
* Dark mode
* Whatever else you need

Structure's solid, so you won't have to refactor everything just to add new stuff.

## File Setup

```text
pinterest-gallery/
├── index.html          (the main page)
├── css/
│   └── style.css      (all the styling)
├── js/
│   └── app.js         (makes everything work)
└── README.md          (what you're reading)

```

Simple and organized.

## The Technical Bits

If you care about the details: images load using the Fetch API, masonry layout uses CSS columns (no JavaScript calculations), infinite scroll checks your scroll position, and the modal locks page scroll when open.
It's efficient, doesn't hammer the browser, and loads fast.

## License Thing

Use it however you want. Personal projects, client work, modify it, extend it - I don't care. Just go build something cool with it.

## Bottom Line

This is a real, working image gallery that you can actually use. Not a tutorial project, not a proof of concept - something that works properly and looks good doing it.
The code's clean, the design's professional, and it does what it's supposed to do without making you jump through hoops.

That's it. Go grab that API key and give it a try.