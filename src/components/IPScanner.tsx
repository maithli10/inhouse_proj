import { useState } from "react";

export const IPScanner = () => {
  const [ip, setIp] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleScan = async () => {
    if (!ip) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`http://localhost:5000/scan?ip=${ip}`);
      const data = await res.json();

      setResult(data);
    } catch (err) {
      setError("Scan failed. Check backend.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg space-y-4">

      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        🔍 IP Vulnerability Scanner
      </h3>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter IP or range (e.g. 192.168.1.1 or 192.168.1.0/24)"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
        />

        <button
          onClick={handleScan}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
        >
          {loading ? "Scanning..." : "Scan"}
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {result && (
        <div className="space-y-3">

          <div>
            <h4 className="font-semibold text-green-500">Open Ports:</h4>
            <p>{result.ports.join(", ")}</p>
          </div>

          <div>
            <h4 className="font-semibold text-red-500">Vulnerabilities:</h4>
            <p>{result.vulns.join(", ")}</p>
          </div>

        </div>
      )}
    </div>
  );
};