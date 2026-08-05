---
layout: project
title: "Bestie: Tells Your Story to the AI, Keeps Your Secrets With Her"
summary: A privacy-preserving proxy that sanitizes prompts before they reach LLM providers.
tags: [AI Security, Data Privacy]
github: https://github.com/Yamilithia/Bestie
order: 0
---

## Problem

AI models are useful precisely because you can hand them real, messy,
context-rich data — but that's the same reason teams hold back from using
them on anything sensitive. Pasting confidential data into a third-party
model is a one-way door: once it's sent, you no longer control where it
goes.

## Approach

- Building Bestie as a proxy that sits between you and the model: your
  prompt passes through her first
- She detects and sanitizes sensitive data — PII, credentials, internal
  identifiers — before the prompt ever reaches the LLM provider
- Designed to work across AI providers rather than locking into one, so the
  protection travels with you regardless of which model you use
- Responses are desanitized locally, so the workflow stays seamless on the
  user's end

## Status

Early and in active development. Following the same instinct I bring to
security tooling at work: scope it small, ship something that actually
works, then expand. Progress and technical write-ups will land here and on
the [blog]({{ '/blog/' | relative_url }}).
