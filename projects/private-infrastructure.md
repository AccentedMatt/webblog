---
layout: project
title: Private Infrastructure Platform
subtitle: Designing and operating self-hosted digital services
permalink: /projects/private-infrastructure/
description: An independent infrastructure engineering project focused on digital sovereignty, secure service delivery, network architecture and operational resilience.
---

[← Back to projects]({{ '/projects/' | relative_url }})

**October 2025 – Present · Independent engineering project · Ongoing**

I operate a private infrastructure platform to retain control over my data, reduce dependence on subscription services and make useful applications available whenever I need them. The project began in October 2025, building on earlier Raspberry Pi experimentation. Following two rebuilds, I moved towards documented infrastructure, segmented networking and centralised service discovery.

The platform now serves multiple household devices, with restricted remote access for a small number of authorised users. My design priorities are security and privacy by design, reliability and minimal ongoing maintenance.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:1.5rem 0;">
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">6</strong><br>Compute nodes</div>
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">~30</strong><br>VMs / LXCs</div>
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">~100+</strong><br>Docker containers</div>
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">~15</strong><br>User-facing apps</div>
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">10GbE</strong><br>Network backbone</div>
  <div style="border:1px solid #888;border-radius:6px;padding:12px;"><strong style="font-size:1.5em;">2h+</strong><br>UPS runtime target</div>
</div>

*Approximate scale as of November 2026; battery runtime is a design objective, not a measured guarantee.*

## Infrastructure and networking

Bare-metal Proxmox VE hosts virtual machines and Linux containers, while low-power ARM systems run Ubuntu and Docker. I select VMs where independent kernels and stronger isolation are required, and LXCs for suitable lighter workloads.

MikroTik and UniFi equipment provide the network foundation. A 10GbE VLAN trunk supports a router-on-a-stick architecture, chosen to accommodate aggregate inter-VLAN traffic from predominantly 1GbE and 2.5GbE connections. Firewall policies permit only necessary communication between security zones. Network diagrams, IP address management, firewall policies and asset records support ongoing administration.

<figure style="margin:1.4rem 0;">
  <div style="border:1px solid #888;border-radius:6px;padding:10px;text-align:center;">Routing, firewall and authorised VPN access</div>
  <div aria-hidden="true" style="text-align:center;padding:4px;">&#8595; 10GbE VLAN trunk</div>
  <div style="border:1px solid #888;border-radius:6px;padding:10px;text-align:center;">Managed switching and segmented networks</div>
  <div aria-hidden="true" style="text-align:center;padding:4px;">&#8595;</div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
    <div style="border:1px solid #888;border-radius:6px;padding:10px;text-align:center;">Client devices</div>
    <div style="border:1px solid #888;border-radius:6px;padding:10px;text-align:center;">Virtualised workloads</div>
    <div style="border:1px solid #888;border-radius:6px;padding:10px;text-align:center;">Restricted networks</div>
  </div>
  <figcaption style="margin-top:8px;font-size:.9em;">Conceptual network architecture; physical topology and addresses are omitted.</figcaption>
</figure>

<figure style="margin:1.4rem 0;">
  <a href="{{ '/assets/images/projects/private-infrastructure/virtualisation-metrics.png' | relative_url }}"><img src="{{ '/assets/images/projects/private-infrastructure/virtualisation-metrics.png' | relative_url }}" alt="Proxmox server load and memory utilisation graphs" width="1645" height="244" loading="lazy" style="display:block;max-width:100%;height:auto;"></a>
  <figcaption style="margin-top:8px;font-size:.9em;">Resource utilisation on one Proxmox host. Cropped to remove identifying and administrative details.</figcaption>
</figure>

## Security and service access

Internal DNS uses split-horizon resolution, filtering, encrypted upstream DNS over HTTPS and redundant Technitium servers. In June 2026, I migrated from Pi-hole to Technitium to gain greater control over DNS configuration.

Distributed host-level Nginx reverse proxies provide consistent HTTPS access to applications. Certbot uses DNS-01 validation to obtain publicly trusted certificates without exposing application endpoints for certificate issuance. Scheduled renewal checks automate certificate maintenance. Remote access is provided through VPNs, with network and application-level restrictions.

<figure style="margin:1.4rem 0;">
  <a href="{{ '/assets/images/projects/private-infrastructure/dns-metrics.png' | relative_url }}"><img src="{{ '/assets/images/projects/private-infrastructure/dns-metrics.png' | relative_url }}" alt="Technitium DNS dashboard showing aggregate query volumes and blocked requests" width="1548" height="919" loading="lazy" style="display:block;max-width:100%;height:auto;"></a>
  <figcaption style="margin-top:8px;font-size:.9em;">DNS dashboard snapshot: approximately 6.5 million queries and 1.55 million blocked queries (23.66%) recorded in the displayed period. Earlier Pi-hole statistics are not included; blocked queries do not necessarily represent malicious activity.</figcaption>
</figure>

## Service deployment and user experience

I evaluate new applications locally, adapt their images or Compose configurations, and integrate them into the platform. Docker Compose files and setup scripts are version-controlled in GitLab. I avoid unnecessary root execution, write permissions and Docker socket exposure, and keep secrets out of Compose YAML. Software releases are tracked through FreshRSS; suitable workloads update automatically, while more critical services use version pinning and manual updates.

<figure style="margin:1.4rem 0;">
  <div style="border:1px solid #888;border-radius:6px;padding:12px;text-align:center;line-height:2;">Identify a need &rarr; Evaluate and configure &rarr; Deploy<br> &darr; <br>DNS and reverse proxy &rarr; TLS &rarr; Monitor &rarr; Publish</div>
  <figcaption style="margin-top:8px;font-size:.9em;">Generalised service integration workflow.</figcaption>
</figure>

A central homepage provides a single entry point for services including password management, document storage, calendar synchronisation and media. Integrated media requests allow users to request content without navigating the separate backend.

<figure style="margin:1.4rem 0;">
  <a href="{{ '/assets/images/projects/private-infrastructure/service-portal.png' | relative_url }}"><img src="{{ '/assets/images/projects/private-infrastructure/service-portal.png' | relative_url }}" alt="Household service portal with application shortcuts and availability summary" width="1883" height="540" loading="lazy" style="display:block;max-width:100%;height:auto;"></a>
  <figcaption style="margin-top:8px;font-size:.9em;">Centralised service discovery, presenting applications rather than their underlying infrastructure.</figcaption>
</figure>

## Observability and resilience

Uptime Kuma monitors availability through HTTP, ICMP and DNS checks, with ntfy delivering outage notifications. The status page abstracts underlying dependencies into user-facing capabilities: existing media playback can remain available even when the request backend fails. Internet connectivity is also represented by multiple checks. These indicators communicate component availability, rather than guarantee every end-to-end user action succeeds.

<figure style="margin:1.4rem auto;max-width:720px;">
  <a href="{{ '/assets/images/projects/private-infrastructure/service-status.png' | relative_url }}"><img src="{{ '/assets/images/projects/private-infrastructure/service-status.png' | relative_url }}" alt="Status page separating internet connectivity, household services, request systems and core infrastructure" width="1081" height="1090" loading="lazy" style="display:block;max-width:100%;height:auto;"></a>
  <figcaption style="margin-top:8px;font-size:.9em;">Service-oriented status reporting at one point in time; not a long-term availability benchmark.</figcaption>
</figure>

APC UPS protection addresses interruptions to the external electricity supply. PowerChute supports shutting down redundant systems to conserve battery capacity and prioritise essential workloads. The design targets at least two hours of battery operation, with three to four hours estimated under favourable conditions. This trades some redundancy for longer service continuity during extended outages.

## Outcomes and further development

The most significant change has been moving from individually bookmarked applications to an integrated platform with consistent service access and availability visibility. I have been able to leave the infrastructure unattended for periods of one to two months and return to a functioning environment, allowing me to balance the project with university, work and other interests.

Further development will focus on centralised hardware monitoring, documented and tested backup restoration, and more comprehensive functional checks. I am also exploring network redundancy. These are development areas rather than claims of existing high availability or disaster recovery capability.

*This is a residential engineering project, not a commercial hosting platform. Identifying infrastructure details and administrative information are intentionally omitted. Screenshots have been cropped for privacy; the figures are historical snapshots, not live metrics.*
