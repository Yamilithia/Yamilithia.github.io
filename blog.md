---
layout: page
title: Blog
permalink: /blog/
---

Notes on the work — what moved the needle, what didn't, and what I'm learning
translating security work into writing.

<div class="post-list">
{% for post in site.posts %}
<div class="post-item">
  <p class="post-date">{{ post.date | date: "%B %-d, %Y" }}</p>
  <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
  {% if post.excerpt %}<p>{{ post.excerpt | strip_html | truncatewords: 30 }}</p>{% endif %}
</div>
{% endfor %}
</div>

<div class="coming-soon">
  <h2>Coming soon</h2>
  <ul>
    <li>Detecting the absence of detection: a Sentinel use case for catching silent data source outages</li>
  </ul>
</div>
