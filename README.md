## tools used
- bun
- astro

## ai policy
read [[CLAUDE.md]]

## guide
- css themes: each css file is a complete theme set, which replaces colors and behavior of default elements

## atomic design
https://atomicdesign.bradfrost.com/chapter-2/
- atoms: `./src/components/atoms`
- molecules: `./src/components/molecules`
- organisms: `./src/components/organisms`
- templates: `./src/layouts`
- pages: `./src/pages`

## goals
- a basic landing page in style of old web
- text, lines, shaders and 88x31 only
- rss feed regarding news _I_ find necessary
- miku says trans rights!
- (silent) now playing, which fetches a random song from my soundcloud likes (cached)
- the least amount of client side javascript used; clients should fully work without javascript (use SSR)
- miku cursor
- book of friends: steam oid sign in, create ur own friend entry in form of a md preset doc; steam acc level must be above 30

## rss
- https://hachyderm.io/@dotmeow.rss
- https://hackernewsrss.com/feed.xml
- https://this-week-in-rust.org/rss.xml
- https://archlinux.org/feeds/packages/x86_64/
- https://rss.dw.com/rdf/rss-en-ger
- https://rss.dw.com/rdf/rss-en-eu
- https://rss.arxiv.org/rss/gr-qc+cs.GT
- https://bsky.app/profile/euronews.com/rss
- https://bsky.app/profile/english.lemonde.fr/rss
- https://bsky.app/profile/valorantnews.bsky.social/rss
- https://bsky.app/profile/kwiozsn.bsky.social/rss

## splits
### client side (not user specific; client side js)
- miku cursor
### server side (user specific (like cookies, session or steam oid))
- motd

## inspiration
- https://rice.place/home.html
- https://dyl.blue/
- https://leash.me/
- https://kuvii.me/
- https://nukochannel.neocities.org/

## todo
- [] when text resizes: play animation to hide the pixel discoloration
- [] when selecting text: make something cool
- [] bold, italic and underline text all have _fancy_ passive animations and interactions