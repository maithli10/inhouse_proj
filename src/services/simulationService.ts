import { Device, Alert, TrafficData, generateAlerts, mockDevices } from './mockData';

export type SimulationType = 'normal' | 'attack' | 'port-scan' | 'bot';

class SimulationService {
  private listeners: ((data: { traffic: TrafficData; alerts?: Alert[] }) => void)[] = [];
  private interval: number | null = null;
  private currentMode: SimulationType = 'normal';

  subscribe(callback: (data: { traffic: TrafficData; alerts?: Alert[] }) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private notify(data: { traffic: TrafficData; alerts?: Alert[] }) {
    this.listeners.forEach(cb => cb(data));
  }
  
  private lastAlertTime = 0;  
  private analyzeTraffic(traffic: TrafficData): Alert[] {
    const now = Date.now();
    if (now - this.lastAlertTime < 5000) {
    return [];
}
  let alerts: Alert[] = [];

  // 🚨 DDoS detection
  if (traffic.packetsPerMinute > 8000) {
    alerts.push({
      id: `alert-${Date.now()}`,
      timestamp: new Date(),
      deviceId: "device-1",
      deviceName: "Smart Camera",
      severity: "high",
      anomalyScore: 90,
      attackType: "DDoS Attack",
      description: "Extremely high traffic detected (possible DDoS)"
    });
  }

  // ⚠️ Port scan
  if (traffic.connections > 150) {
    alerts.push({
      id: `alert-${Date.now()}`,
      timestamp: new Date(),
      deviceId: "device-2",
      deviceName: "Router",
      severity: "medium",
      anomalyScore: 60,
      attackType: "Port Scan",
      description: "Too many connections opened"
    });
  }

  // 🔐 Suspicious activity
  if (traffic.bandwidth > 80) {
    alerts.push({
      id: `alert-${Date.now()}`,
      timestamp: new Date(),
      deviceId: "device-3",
      deviceName: "Smart TV",
      severity: "low",
      anomalyScore: 30,
      attackType: "Unauthorized Access",
      description: "Unusual bandwidth usage"
    });
  }
  if (alerts.length > 0) {
  this.lastAlertTime = now;
}
  return alerts;
}
    private calculateRisk(alerts: Alert[]): number {
  let risk = 0;

  alerts.forEach(a => {
    if (a.severity === "high") risk += 50;
    else if (a.severity === "medium") risk += 30;
    else risk += 10;
  });

  return Math.min(risk, 100);
}
  start() {
    if (this.interval) return;

    this.interval = window.setInterval(() => {
      const traffic = this.generateTrafficPoint();
      const alerts = this.analyzeTraffic(traffic);
      const risk = this.calculateRisk(alerts);
      this.notify({ traffic, alerts });
    }, 3000);
  }

  
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  setMode(mode: SimulationType) {
    this.currentMode = mode;
  }

  private generateTrafficPoint(): TrafficData {
    const basePackets = 3500;
    const baseBandwidth = 35;
    const baseConnections = 75;

    let multiplier = 1;
    let noise = 0.2;

    switch (this.currentMode) {
      case 'attack':
        multiplier = 3;
        noise = 0.5;
        break;
      case 'port-scan':
        multiplier = 2;
        noise = 0.3;
        break;
      case 'bot':
        multiplier = 1.5;
        noise = 0.4;
        break;
    }

    return {
      timestamp: new Date(),
      packetsPerMinute: Math.floor(basePackets * multiplier * (1 + (Math.random() - 0.5) * noise)),
      bandwidth: Math.floor(baseBandwidth * multiplier * (1 + (Math.random() - 0.5) * noise)),
      connections: Math.floor(baseConnections * multiplier * (1 + (Math.random() - 0.5) * noise))
    };
  }

  private generateAlert(): Alert[] {
    const device = mockDevices[Math.floor(Math.random() * mockDevices.length)];
    const attackTypes = ['Port Scan', 'DDoS Attack', 'Unauthorized Access', 'Brute Force'];
    const attackType = attackTypes[Math.floor(Math.random() * attackTypes.length)];

    const severity = this.currentMode === 'normal' ? 'low' :
                     this.currentMode === 'attack' ? 'high' : 'medium';

    return [{
      id: `alert-${Date.now()}`,
      timestamp: new Date(),
      deviceId: device.id,
      deviceName: device.name,
      severity: severity as 'low' | 'medium' | 'high',
      anomalyScore: severity === 'high' ? Math.floor(Math.random() * 20) + 80 :
                    severity === 'medium' ? Math.floor(Math.random() * 30) + 50 :
                    Math.floor(Math.random() * 30) + 20,
      attackType,
      description: `${attackType} detected from ${device.ipAddress}. Unusual traffic pattern observed.`
    }];
  }

  simulateAttack(type: SimulationType) {
    this.setMode(type);

    setTimeout(() => {
      this.setMode('normal');
    }, 15000);
  }
}

export const simulationService = new SimulationService();
