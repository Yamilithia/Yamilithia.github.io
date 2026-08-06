---
layout: post
title: "Detecting the Absence of Detection: A Sentinel Use Case for Catching Silent Data Source Outages"
date: 2026-08-06
---

## The moment it clicked

I was writing an analytic rule in Microsoft Sentinel when I noticed something that should have set off alarms days earlier: a data source hadn't sent a single event in 48 hours. No errors, no failed connector alerts, nothing red in the dashboard. Just silence, dressed up as normal.

That silence made me stop and ask a question I hadn't taken seriously in a while: **is a SIEM even worth it if the data it depends on can vanish without anyone noticing?**

## The uncomfortable question

Since the earliest days of cybersecurity operations, the SIEM has been treated as the center of gravity for detection and for the SOC's daily work. But that centrality only holds if the data that's supposed to be there actually *is* there. A correlation rule, a threat hunt, an incident investigation — all of it assumes the evidence exists in the platform we're querying.

So what happens when the exact events we need for an investigation are the ones that quietly stopped arriving three days before the incident even started?

## Why the SIEM still earns its place

Despite that gap, I don't think the answer is to walk away from the SIEM model. Having the ability to correlate an entire enterprise's event ecosystem in a single place is still genuinely powerful — arguably more so now than ever, with AI-augmented capabilities that can parse, interpret, and connect that volume of data far faster and more consistently than a human analyst working alone.

The SIEM isn't the problem. **Assuming the SIEM is always fed is the problem.**

That responsibility — keeping the pipeline healthy, not just the rules clever — still belongs to us. Detection engineering usually optimizes for "what does malicious activity look like in the data." It rarely optimizes for "what does the *absence* of data look like, and how would we even know."

## Designing a detection for silence

That gap is what led me to build a KQL-based analytic rule that detects when Sentinel stops receiving data from a given source — not by looking for something malicious, but by looking for something *missing*.

The logic is straightforward: for each critical data source, track the timestamp of its most recent event, compare that against an expected freshness threshold, and alert when a source goes quiet for longer than it should.

```kql
// Detect silent data source outages in Sentinel
let ExpectedSources = datatable(SourceName: string, MaxSilenceHours: int)
[
    "SecurityEvent",      2,   // Windows Security Events
    "CommonSecurityLog",  4,   // Firewalls / CEF sources
    "Syslog",             4,   // Linux / network syslog
    "OfficeActivity",     6,   // Microsoft 365 audit logs
    "SigninLogs",         2    // Entra ID sign-ins
];
union isfuzzy=true
    (SecurityEvent      | summarize LastEvent = max(TimeGenerated) | extend SourceName = "SecurityEvent"),
    (CommonSecurityLog  | summarize LastEvent = max(TimeGenerated) | extend SourceName = "CommonSecurityLog"),
    (Syslog             | summarize LastEvent = max(TimeGenerated) | extend SourceName = "Syslog"),
    (OfficeActivity     | summarize LastEvent = max(TimeGenerated) | extend SourceName = "OfficeActivity"),
    (SigninLogs         | summarize LastEvent = max(TimeGenerated) | extend SourceName = "SigninLogs")
| join kind=inner ExpectedSources on SourceName
| extend HoursSinceLastEvent = datetime_diff('hour', now(), LastEvent)
| where HoursSinceLastEvent > MaxSilenceHours
| project SourceName, LastEvent, HoursSinceLastEvent, MaxSilenceHours
```

Scheduled on a recurring basis, this rule flips detection logic on its head: instead of hunting for a signal in the data, it hunts for the *lack* of a signal where one is expected. When a source that normally logs every few minutes goes hours without a single event, that's worth an incident on its own — regardless of whether anything malicious caused it.

## Making it operational, not noisy

A rule like this can turn into alert fatigue fast if it's deployed carelessly, so a few things matter in practice:

- **Per-source thresholds, not one global rule.** A domain controller and a low-volume SaaS connector don't share the same "normal." The threshold has to reflect each source's real logging cadence.
- **Maintenance and known-change windows.** Planned decommissions, connector migrations, or scheduled maintenance shouldn't page anyone. Build in a suppression path for known changes.
- **Clear ownership.** Every source in the list should map to a team or an individual responsible for it — otherwise the alert fires into a void just like the missing logs did.
- **Track it as coverage, not just uptime.** A silent source isn't only an operational issue; it's a detection coverage gap. If a critical log source is dark, every detection rule that depends on it is effectively disabled, and that should be visible to whoever owns detection coverage decisions.

## The takeaway

It's tempting to treat data source health as background maintenance — the unglamorous work that happens around the "real" detection engineering. It isn't. Keeping a SIEM current, complete, and fed with the data that actually matters is some of the most important work a SOC does, precisely because it's invisible when it's done right and catastrophic when it isn't.

Every correlation rule, every threat hunt, every incident timeline is only as trustworthy as the pipeline behind it. A brilliant detection rule sitting on top of a silent data source isn't a detection rule at all — it's a false sense of coverage. So the discipline of watching the data itself, not just what the data reveals, deserves the same rigor, ownership, and priority we give to writing the analytics that depend on it.
