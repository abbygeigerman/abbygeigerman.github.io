---
layout: base
title: About Abby Geigerman
description: >-
  Meet Abby Geigerman, YA fantasy author of The Power of Shadows, tea drinker and writing vlogger.
  Her writing journey, favourite books, and how to get in touch for events and media.
permalink: /aboutme/
image: /assets/img/abby-1000.jpg
---
<div class="wrap">
  <div class="about" style="padding:clamp(32px,7vw,72px) 0">
    <img class="portrait" src="{{ '/assets/img/abby-600.jpg' | relative_url }}"
         srcset="{{ '/assets/img/abby-600.jpg' | relative_url }} 600w, {{ '/assets/img/abby-1000.jpg' | relative_url }} 1000w"
         sizes="(min-width: 760px) 420px, 92vw" width="600" height="600"
         alt="Abby Geigerman smiling and holding a copy of The Power of Shadows" fetchpriority="high">
    <div>
      <h1>Hello, I'm Abby</h1>
      <p class="sub" style="font-style:italic;font-size:21px;margin:12px 0 20px">YA fantasy author, tea enthusiast and storyteller</p>
      <p class="lede">In addition to being a writer, I'm a tea-loving hopeless romantic, active BookTok-er, cozy writing YouTube vlogger, and a Rice University graduate with a degree in computer science. I love writing fantastical, immersive stories and exploring diverse character relationships in grand magical adventures.</p>
    </div>
  </div>
</div>

<div class="wrap narrow prose" style="padding-bottom:clamp(40px,7vw,72px)">
  <h2>My writing journey</h2>
  <p>My first YA fantasy novel, <a href="{{ '/the-power-of-shadows/' | relative_url }}"><em>The Power of Shadows</em></a>, is out now, and I'm working on <em>Potentia</em>, a rivals-to-lovers story set in a magical university where people defy the laws of physics.</p>
  <p>My writing tends to include a lot of feet-kicking romance, powerful women, unique magic systems, atmospheric locations, found families and complicated family dynamics. I am also a sucker for enemies to lovers, rivals to lovers, or any variation of the two!</p>

  <h2>What I love to read</h2>
  <p>Some of my favourites:</p>
  <ul>
    <li><em>Babel</em> by R.F. Kuang</li>
    <li><em>Seven Days in June</em> by Tia Williams</li>
    <li><em>A Court of Mist and Fury</em> by Sarah J. Maas</li>
    <li><em>The Atlas Six</em> by Olivie Blake</li>
  </ul>

  <h2>Fun facts</h2>
  <p>You'll never catch me without a beverage in hand (usually tea, coffee, kombucha, or any combination of the three) and at least one or two books within reach. I have shelves, but I still insist on stacking books on my desk like a dragon hoarding treasure.</p>
  <p><strong>Send me your book recommendations!</strong> I'm always looking for my next great read.</p>
</div>

<section class="band" style="padding-top:0">
  <div class="wrap pair">
    <div class="card on-field">
      <span class="caption">Get in touch</span>
      <h2 style="font-size:28px">Events, media and everything else</h2>
      <p>For interviews, events, collaborations or book recommendations, email me at <strong>{{ site.email }}</strong>.</p>
      <a class="btn" href="mailto:{{ site.email }}">Email Abby</a>
    </div>
    <div class="card outline">
      <span class="caption">Follow along</span>
      <h2 style="font-size:28px">@abbygeigerman everywhere</h2>
      <p>Writing updates, book recommendations and behind-the-scenes process.</p>
      <ul class="social">
        {% for l in site.footer_links %}<li><a href="{{ l.url }}" rel="me noopener">{{ l.title }}</a></li>{% endfor %}
      </ul>
    </div>
  </div>
</section>
