def calculate_risk(vulnerabilities):

    score = 0

    for vuln in vulnerabilities:

        severity = vuln.get("severity", "").upper()

        if severity == "CRITICAL":
            score += 4
        elif severity == "HIGH":
            score += 3
        elif severity == "MEDIUM":
            score += 2
        elif severity == "LOW":
            score += 1

    if score >= 6:
        return "HIGH"
    elif score >= 3:
        return "MEDIUM"
    else:
        return "LOW"