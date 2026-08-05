---
layout: page
title: Projects
permalink: /projects/
---

Tools built in the open, closing a specific, measurable gap.

{% assign projects = site.projects | sort: "order" %}
<div class="card-grid">
{% for project in projects %}
<a class="card" href="{{ project.url | relative_url }}">
  <p class="eyebrow{% if project.github %} eyebrow-github{% endif %}">
    {% if project.github %}Open Source · GitHub{% else %}Case Study{% endif %}
  </p>
  <h3>{{ project.title }}</h3>
  <p>{{ project.summary }}</p>
  {% if project.tags %}
  <div class="tag-row">
    {% for tag in project.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
  </div>
  {% endif %}
</a>
{% endfor %}
</div>
