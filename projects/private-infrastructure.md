---
layout: project
title: Private Infrastructure Platform
subtitle: Designing and operating self-hosted household services
permalink: /projects/private-infrastructure/
description: An independent infrastructure engineering project exploring private service delivery, networking, security and service-oriented monitoring.
---

[← Back to projects]({{ '/projects/' | relative_url }})

**2026 – Present · Independent project · Ongoing**

I maintain a private infrastructure platform that provides digital services for my household. What began as a homelab has developed into a more user-focused environment where other people can access applications without needing to understand the infrastructure behind them.

The aim is not to run as many services as possible. I want to provide useful, privacy-conscious services that are straightforward to access and do not require constant maintenance on my part.

## Architecture

The platform uses Linux, Proxmox and Docker to host services, with MikroTik networking, internal DNS and reverse proxying providing a consistent way to access them. A central homepage acts as the entry point for household users, while service health is presented separately through a status page.

<figure class="project-architecture" aria-label="Simplified logical architecture" style="margin: 1.5rem 0;">
  <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Household devices<br><small>Browser and compatible client applications</small></div>
  <div aria-hidden="true" style="text-align: center; padding: 5px;">&#8595;</div>
  <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Internal DNS &amp; HTTPS service access<br><small>Consistent names and reverse proxy routing</small></div>
  <div aria-hidden="true" style="text-align: center; padding: 5px;">&#8595;</div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px;">
    <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Service homepage</div>
    <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Household applications</div>
    <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Service status</div>
  </div>
  <div aria-hidden="true" style="text-align: center; padding: 5px;">&#8595;</div>
  <div style="border: 1px solid #888; border-radius: 6px; padding: 12px; text-align: center;">Virtualised and containerised infrastructure<br><small>Linux · Proxmox · Docker</small></div>
  <figcaption style="margin-top: 10px;">Simplified logical view. Physical topology, addressing and management access are intentionally omitted.</figcaption>
</figure>

## Engineering decisions

### Service delivery

Household users access a central service directory rather than needing to remember individual addresses. Applications provide media streaming, document management, password synchronisation, calendars and shared task management. Media requests are integrated into the media interface so the user does not need to interact with the separate request-management backend.

### Networking and security

Internal DNS and HTTPS provide consistent service access without relying on IP addresses. Publicly trusted certificates are obtained using DNS-based validation, which avoids requiring public access to internal web services for certificate issuance. Reverse proxying separates the service address presented to users from the underlying application endpoint.

### Monitoring from the user's perspective

I use Uptime Kuma to monitor services and present their availability in terms of household-facing capabilities rather than exposing every backend component. Media playback and new media requests are separate capabilities: the request pipeline can be impaired while existing content remains accessible. Internet connectivity is also represented through multiple checks rather than relying on a single endpoint.

| Capability | What the monitoring aims to distinguish |
| --- | --- |
| Media playback | Access to existing media versus problems with new requests |
| Media requests | Availability of the request backend and its supporting components |
| Internet connectivity | Connectivity issues across multiple checks |
| DNS resolution | Availability of internal name resolution |
| Password and calendar synchronisation | Availability of the respective synchronisation services |

The status page is a useful way to communicate service availability. Component checks do not, by themselves, prove that every user action succeeds; more comprehensive functional checks are an area for further development.

## What I have learned

Operating services for other people changes the way I approach infrastructure. Clear service boundaries, meaningful monitoring and a consistent user experience matter as much as getting individual applications running. A more complex architecture is not necessarily a better one if it introduces additional maintenance or failure modes.

This project also complements my university and commercial experience by giving me an environment in which to apply networking, security and operational concepts independently.

## Further development

My priorities are to improve reproducibility through configuration management, document and test backup restoration, and extend functional monitoring where it adds practical value. I am also exploring network redundancy, but these are development objectives rather than claims about current availability.

## Privacy and scope

This is a residential project, not a commercial hosting platform. Infrastructure identifiers, network addressing, management endpoints and household information have been omitted from this case study. The architecture is presented at a conceptual level and no production-scale availability claims are made.
