def identify_device(ports):

    device_type = "Unknown Device"
    risk_level = "Low"

    port_list = [p["port"] for p in ports]

    # Windows machines
    if 135 in port_list and 445 in port_list:
        device_type = "Windows Machine"
        risk_level = "Medium"

    # Databases
    if 5432 in port_list:
        device_type = "Database Server"
        risk_level = "High"

    # Cameras
    if 554 in port_list:
        device_type = "IP Camera"
        risk_level = "High"

    # Printers
    if 9100 in port_list:
        device_type = "Network Printer"
        risk_level = "Medium"

    # IoT devices
    if 1883 in port_list:
        device_type = "IoT MQTT Device"
        risk_level = "High"

    return {
        "device_type": device_type,
        "risk_level": risk_level
    }