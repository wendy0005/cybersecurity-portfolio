# SOC Analyst Career Plan

## Step 1: Complete a structured SOC curriculum (Weeks 1–4)

Follow one end-to-end Tier 1 analyst track to learn how alerts are investigated.

- **TryHackMe — SOC Level 1 Path:** Study phishing header analysis, Wireshark packet inspection, Snort and Zeek intrusion detection, Windows Event Logs and Sysmon, Linux authentication logs, and Splunk SIEM triage.
- **Free alternatives — LetsDefend free tier or Blue Team Labs Online:** Practise investigating simulated alerts, examining endpoint logs and emails, following containment playbooks, and writing incident closure notes. Check which exercises are available for free.

**Goal:** Finish the core SIEM, Windows and Linux log analysis, and network traffic rooms. Save short Markdown notes describing how you investigated each scenario.

## Step 2: Build and document a home-lab SIEM (Weeks 5–7)

Build a project you can discuss when interviewers ask about SIEMs and log investigation.

1. **Set up Wazuh:** Install the open-source SIEM and EDR platform on an Ubuntu VM or in Docker on your PC.
2. **Connect two endpoints:** Install a Wazuh agent on one Windows VM and one Linux VM.
3. **Simulate activity in your own lab and investigate:**
   - Generate failed SSH and RDP login attempts. Find the authentication failure alerts, including Windows Event ID 4625 or Linux `sshd` failures.
   - Enable file integrity monitoring on a sensitive folder, such as `/etc` or System32. Modify a test file and capture the alert.
   - Scan a local test web server with Nikto or Nmap and inspect the resulting logs.
4. **Publish a clean GitHub README:** Include an architecture diagram, screenshots of the Wazuh alerts, and a short incident report describing what happened, the relevant MITRE ATT&CK technique, and how you would remediate it.

## Step 3: Work toward an entry certification (Weeks 8–12)

Choose one recognized baseline credential to complement your CS degree:

- **ISC2 Certified in Cybersecurity (CC):** An entry-level option covering security principles, incident response, access controls, and network security. ISC2 has offered free self-paced training and an exam; check current eligibility, availability, and annual maintenance fees before enrolling.
- **CompTIA Security+:** An industry-recognized alternative. Check the current exam version, fees, and objectives before registering.

## Step 4: Target entry channels in Malaysia

Start applying as your Wazuh lab takes shape and your certification is in progress.

- **Hybrid industrial training and internships:** Apply around 3–4 months before your university internship semester. Consider DXC Technology, PwC (IT Risk Assurance or Cybersecurity), EY, Ensign Infosecurity, and Logicalis. Ask about hybrid flexibility after initial onboarding.
- **Remote IT, system administration, or cloud support:** Consider part-time or remote Linux/cloud support and junior DevOps roles as a bridge. They can build log-reading and infrastructure troubleshooting experience relevant to SOC work.
- **Local experience in Kelantan:** Look for IT infrastructure or support roles with local MSPs, hospitals, and enterprise IT teams around Kota Bharu. Use them to build networking and Windows/Linux administration experience before applying to KL-based SOC teams.
