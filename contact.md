---
layout: page
title: Contact
permalink: /contact/
---

<p class="lead">Have a question, an opportunity, or feedback? Send it over — I read everything myself.</p>

<form action="https://formspree.io/f/{{ site.formspree_id }}" method="POST" class="contact-form">
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required>

  <label for="email">Email</label>
  <input type="email" id="email" name="_replyto" required>

  <label for="subject">Subject</label>
  <input type="text" id="subject" name="subject" required>

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="6" required></textarea>

  <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">

  <button type="submit" class="btn btn-primary">Send message</button>
</form>
