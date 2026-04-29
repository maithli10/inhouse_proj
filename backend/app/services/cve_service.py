def get_cve_for_service(service, version):

    service = service.lower().strip().replace("?", "")
    version = version.lower()

    cve_db = {

        # ---------------- DATABASES ----------------
        "postgresql": [
            {
                "version_keyword": "9.6",
                "cve": "CVE-2019-9193",
                "severity": "HIGH",
                "description": "Remote code execution in PostgreSQL 9.6"
            }
        ],

        "mysql": [
            {
                "version_keyword": "5.7",
                "cve": "CVE-2016-6662",
                "severity": "HIGH",
                "description": "MySQL remote root code execution"
            }
        ],

        # ---------------- WINDOWS / NETWORK ----------------
        "msrpc": [
            {
                "version_keyword": "windows",
                "cve": "CVE-2020-1472",
                "severity": "CRITICAL",
                "description": "Netlogon privilege escalation"
            }
        ],

        "netbios-ssn": [
            {
                "version_keyword": "windows",
                "cve": "CVE-2017-0144",
                "severity": "CRITICAL",
                "description": "SMB EternalBlue exploit"
            }
        ],

        "microsoft-ds": [
            {
                "version_keyword": "windows",
                "cve": "CVE-2017-0144",
                "severity": "CRITICAL",
                "description": "SMB EternalBlue exploit"
            }
        ],

        # ---------------- WEB ----------------
        "http": [
            {
                "version_keyword": "apache",
                "cve": "CVE-2021-41773",
                "severity": "HIGH",
                "description": "Apache path traversal vulnerability"
            }
        ],

        # ---------------- IOT SERVICES ----------------
        "mqtt": [
            {
                "version_keyword": "mosquitto",
                "cve": "CVE-2021-34434",
                "severity": "HIGH",
                "description": "MQTT broker authentication bypass"
            }
        ],

        "rtsp": [
            {
                "version_keyword": "camera",
                "cve": "CVE-2018-9995",
                "severity": "CRITICAL",
                "description": "RTSP camera authentication bypass"
            }
        ],



        "bittorrent-tracker": [
            {
              "version_keyword": "",
              "cve": "CVE-2017-1000158",
              "severity": "MEDIUM",
              "description": "BitTorrent tracker information disclosure"
            }
        ],   

        "telnet": [
            {
                "version_keyword": "",
                "cve": "CVE-2016-0777",
                "severity": "HIGH",
                "description": "Telnet plaintext credential exposure"
            }
        ]

    }


    vulnerabilities = []



    if service in cve_db:
        for entry in cve_db[service]:

            # If no version keyword → always vulnerable (like telnet)
            if entry["version_keyword"] == "":
                clean_entry = {
                                 "cve": entry["cve"],
                                 "severity": entry["severity"],
                                 "description": entry["description"]
                                }

                vulnerabilities.append(clean_entry)

            elif entry["version_keyword"] in version:
                clean_entry = {
                                "cve": entry["cve"],
                                "severity": entry["severity"],
                                "description": entry["description"]
                                }

                vulnerabilities.append(clean_entry)

    print("Matching CVE for:", service, "| version:", version)


    return vulnerabilities