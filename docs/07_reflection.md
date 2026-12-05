# Reflection (400-600 words)

## From first prompt to launch

## What I verified

## Remaining limitations

## Next improvement

Reflection
<!-- DRAFT based on what really happened in this project. Read it, change anything that is not how you felt or what you did, and add your own sentences. Keep it 400–600 words. -->
From the first prompt to launch

At the start I thought TSIS #01 would be mostly about making a nice-looking website with an AI tool. It turned out that the website was the easy part and the engineering process around it was the real work. Before writing any code I wrote down who the site is for, eight sections it must have, twelve functional and eight non-functional requirements, and user stories with acceptance criteria. I also classified every personal detail as public, private or omitted. This planning later saved me time, because whenever something looked wrong I could check it against a requirement instead of guessing.

The build did not go the way I planned. My first Bolt.new account ran out of free tokens after the first prompt. On a second account Bolt generated the files, but the preview showed "No preview available", because a plain HTML site has no server for Bolt to run. When I uploaded the files to InfinityFree, the page appeared as plain text with dashes instead of my name, because the CSS and JavaScript were not loading. Then the profile photo would not load, because the file name in the HTML did not match the uploaded file, and on a Linux server capital letters matter. Each of these problems taught me something practical about how websites are actually served.

What I verified

I learned not to trust AI output just because it looks finished. When I checked Bolt's content file, the Kazakh and Russian versions showed my subjects and activities in English, so the site was not really translated. It also placed my Kabul high school in Almaty. The AI also wrote that I "master" Python, which was not accurate, so I changed it to a factual description. I checked every sentence about myself and asked for corrections.

For testing I wrote eighteen test cases linked to my acceptance criteria. I checked the language switching, the html lang attribute, the mobile layout at 375 pixels, keyboard navigation, links and HTTPS, and ran Lighthouse and the W3C validator. I also asked another person to use the site on their phone.

The AI code review was useful but not always right. I accepted six findings, for example the keyboard focus colour, which really had a contrast of only about 2:1. I corrected one suggestion: the reviewer wanted me to load the photo from a file, but that was exactly what had failed on my hosting, so I removed the duplicate file and kept the embedded image. I rejected one suggestion to add more detailed future plans, because adding plans I have not decided would be a false claim.

Remaining limitations

The Kazakh and Russian text depends on JavaScript, and free hosting can be slow. My projects section is still small, with only this website and my GitHub profile.

Next improvement

My next step is to add my real course projects in C++, Python and Flutter, with screenshots and links, and to make separate pages for each language so the site works without JavaScript.

What I learned

The most important lesson is that an AI coding tool speeds up writing code but does not replace engineering. Requirements, testing, checking facts and understanding why something fails were all my responsibility. Next time I will deploy and test much earlier, instead of finding the problems at the end.
