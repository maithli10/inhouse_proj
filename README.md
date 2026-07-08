
# Network Vulnerability Scanner

A Flask-based backend application that automates network discovery, port scanning, service detection, vulnerability assessment, and security recommendations using Nmap and PostgreSQL.

## Project Overview

Network security administrators often need to identify devices, discover exposed services, and assess potential security risks within a network. Performing these tasks manually is time-consuming and requires specialized tools.

This project automates that workflow by scanning individual devices or local networks, identifying open ports and running services using Nmap, storing scan results in PostgreSQL, performing rule-based vulnerability mapping using known CVEs, calculating device risk levels, and generating security recommendations.

The project is designed as a simplified backend implementation inspired by commercial vulnerability assessment tools such as Nessus and OpenVAS while focusing on learning network security concepts, backend development, and API design.

## Current Capabilities

- Scan a single device or subnet
- Discover active hosts using Nmap
- Detect open ports and running services
- Store scan history in PostgreSQL
- Perform rule-based CVE mapping
- Calculate device risk levels
- Generate security recommendations
- Track scan progress
- Expose REST APIs for integration

  
