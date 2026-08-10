---
layout: post
title: "Detecting the Absence of Detection: A Sentinel Use Case for Catching Silent Data Source Outages"
title_es: "Detectando la Ausencia de Detección: Un Caso de Uso de Sentinel para Detectar Interrupciones Silenciosas en las Fuentes de Datos"
date: 2026-08-06
date_es: "6 de agosto de 2026"
excerpt: "I was writing an analytic rule in Microsoft Sentinel when I noticed something that should have set off alarms days earlier: a data source hadn't sent a single event in 48 hours. No errors, no failed connector alerts, nothing red in the dashboard. Just silence, dressed up as normal."
---

<div data-lang="en" markdown="1">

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

</div>

<div data-lang="es" hidden markdown="1">

## El momento en que hizo clic

Estaba escribiendo una regla analítica en Microsoft Sentinel cuando noté algo que debería haber encendido las alarmas días antes: una fuente de datos no había enviado un solo evento en 48 horas. Sin errores, sin alertas de conector fallido, nada en rojo en el panel. Solo silencio, disfrazado de normalidad.

Ese silencio me hizo detenerme y hacerme una pregunta que no había tomado en serio en mucho tiempo: **¿vale la pena un SIEM si los datos de los que depende pueden desaparecer sin que nadie se dé cuenta?**

## La pregunta incómoda

Desde los primeros días de las operaciones de ciberseguridad, el SIEM ha sido tratado como el centro de gravedad de la detección y del trabajo diario del SOC. Pero esa centralidad solo se sostiene si los datos que se supone deben estar ahí, realmente *están* ahí. Una regla de correlación, una cacería de amenazas, una investigación de incidentes — todo asume que la evidencia existe en la plataforma que estamos consultando.

Entonces, ¿qué pasa cuando los eventos exactos que necesitamos para una investigación son justo los que dejaron de llegar en silencio tres días antes de que comenzara el incidente?

## Por qué el SIEM sigue ganándose su lugar

A pesar de esa brecha, no creo que la respuesta sea abandonar el modelo de SIEM. Tener la capacidad de correlacionar todo el ecosistema de eventos de una empresa en un solo lugar sigue siendo genuinamente poderoso — posiblemente más ahora que nunca, con capacidades potenciadas por IA que pueden analizar, interpretar y conectar ese volumen de datos mucho más rápido y de forma más consistente que un analista humano trabajando solo.

El SIEM no es el problema. **Asumir que el SIEM siempre está siendo alimentado es el problema.**

Esa responsabilidad — mantener saludable el pipeline, no solo las reglas ingeniosas — sigue siendo nuestra. La ingeniería de detección suele optimizarse para responder "cómo se ve la actividad maliciosa en los datos". Rara vez se optimiza para responder "cómo se ve la *ausencia* de datos, y cómo lo sabríamos siquiera".

## Diseñando una detección para el silencio

Esa brecha fue lo que me llevó a construir una regla analítica basada en KQL que detecta cuando Sentinel deja de recibir datos de una fuente determinada — no buscando algo malicioso, sino buscando algo *que falta*.

La lógica es directa: para cada fuente de datos crítica, se registra la marca de tiempo de su evento más reciente, se compara contra un umbral de frescura esperado, y se genera una alerta cuando una fuente permanece en silencio más tiempo del que debería.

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

Programada de forma recurrente, esta regla invierte la lógica de detección: en lugar de buscar una señal en los datos, busca la *ausencia* de una señal donde se espera una. Cuando una fuente que normalmente registra eventos cada pocos minutos pasa horas sin un solo evento, eso amerita un incidente por sí solo — sin importar si algo malicioso lo causó o no.

## Haciéndolo operativo, no ruidoso

Una regla como esta puede convertirse rápidamente en fatiga de alertas si se implementa sin cuidado, así que en la práctica hay varias cosas que importan:

- **Umbrales por fuente, no una regla global.** Un controlador de dominio y un conector SaaS de bajo volumen no comparten la misma "normalidad". El umbral tiene que reflejar el ritmo real de registro de cada fuente.
- **Ventanas de mantenimiento y cambios conocidos.** Las bajas planificadas, migraciones de conectores o mantenimientos programados no deberían generar alertas a nadie. Hay que incorporar una vía de supresión para cambios conocidos.
- **Propiedad clara.** Cada fuente en la lista debe estar asignada a un equipo o una persona responsable — de lo contrario, la alerta se dispara hacia el vacío, igual que lo hicieron los registros faltantes.
- **Registrarlo como cobertura, no solo como disponibilidad.** Una fuente silenciosa no es solo un problema operativo; es una brecha en la cobertura de detección. Si una fuente de registro crítica está apagada, toda regla de detección que depende de ella está efectivamente deshabilitada, y eso debería ser visible para quien toma las decisiones de cobertura de detección.

## La conclusión

Es tentador tratar la salud de las fuentes de datos como mantenimiento de fondo — el trabajo poco glamoroso que ocurre alrededor de la "verdadera" ingeniería de detección. No lo es. Mantener un SIEM actualizado, completo y alimentado con los datos que realmente importan es parte del trabajo más importante que hace un SOC, precisamente porque es invisible cuando se hace bien y catastrófico cuando no.

Cada regla de correlación, cada cacería de amenazas, cada línea de tiempo de un incidente es tan confiable como el pipeline que hay detrás. Una regla de detección brillante construida sobre una fuente de datos silenciosa no es una regla de detección en absoluto — es una falsa sensación de cobertura. Por eso la disciplina de vigilar los propios datos, y no solo lo que los datos revelan, merece el mismo rigor, la misma responsabilidad y la misma prioridad que le damos a escribir los análisis que dependen de ellos.

</div>
