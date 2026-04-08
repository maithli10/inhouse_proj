import subprocess

def discover_devices(network_range):
    """
    Runs nmap ping scan on the given network range
    and returns raw output
    """
    command = ["nmap", "-sn", network_range]

    result = subprocess.run(
        command,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )

    return result.stdout
