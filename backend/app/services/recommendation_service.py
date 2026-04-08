def get_recommendations(service, port, vulnerabilities):

    service = service.lower().replace("?", "")

    recommendations = []

    # Generic recommendations from vulnerabilities
    for vuln in vulnerabilities:

        severity = vuln.get("severity", "")

        if severity in ["HIGH", "CRITICAL"]:
            recommendations.append("Apply security patches immediately")
        elif severity == "MEDIUM":
            recommendations.append("Review and update the service")
        else:
            recommendations.append("Monitor the service regularly")

    # Service-specific recommendations
    if service == "telnet":
        recommendations.append("Disable Telnet and use SSH instead")

    elif service == "mqtt":
        recommendations.append("Enable authentication on MQTT broker")

    elif service == "rtsp":
        recommendations.append("Change default camera credentials")

    elif service == "postgresql":
        recommendations.append("Update PostgreSQL to latest version")

    elif service == "bittorrent-tracker":
        recommendations.append("Disable BitTorrent service if unnecessary")
        recommendations.append("Block port 6881 on firewall")

    # Remove duplicates
    return list(set(recommendations))