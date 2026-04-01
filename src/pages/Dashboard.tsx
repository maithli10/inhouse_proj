import { useEffect, useState } from 'react';
import { StatCard } from '../components/StatCard';
import { RiskGauge } from '../components/RiskGauge';
import { AlertFeed } from '../components/AlertFeed';
import { TrafficChart } from '../components/TrafficChart';
import { SimulationControlPanel } from '../components/SimulationControlPanel';
import { Monitor, Wifi, AlertTriangle, Shield } from 'lucide-react';
import {
  mockDevices,
  mockAlerts,
  mockTrafficData,
  TrafficData,
  Alert
} from '../services/mockData';
import { simulationService } from '../services/simulationService';
import { Toast } from '../components/Toast';
import { motion } from "framer-motion";
import { IPScanner } from "../components/IPScanner";

export const Dashboard = () => {
  const [trafficData, setTrafficData] = useState<TrafficData[]>(mockTrafficData);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [recentToasts, setRecentToasts] = useState<Alert[]>([]);

  useEffect(() => {
    simulationService.start();

    const unsubscribe = simulationService.subscribe((data) => {
      setTrafficData((prev) => {
        const newData = [...prev.slice(-59), data.traffic];
        return newData;
      });

      if (data.alerts) {
        setAlerts((prev) => [...data.alerts!, ...prev]);
        setRecentToasts((prev) => {
          const updated = [...prev, ...data.alerts!];

          // max 5 alerts
          return updated.slice(-5);
});

        setTimeout(() => {
          setRecentToasts((prev) =>
            prev.filter(a => !data.alerts!.some(alert => alert.id === a.id))
  );
}, 3000);
      }
    });

    return () => {
      unsubscribe();
      simulationService.stop();
    };
  }, []);

  const activeDevices = mockDevices.filter(d => d.status !== 'critical').length;
  const todayAlerts = alerts.filter(a => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return a.timestamp >= today;
  }).length;

  const riskScore = Math.floor(
    (alerts.filter(a => a.severity === 'high').length / alerts.length) * 100
  );

  return (
    <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
      <div className="fixed top-20 right-4 z-50 space-y-2">
        {recentToasts.slice(-3).map((alert) => (
          <Toast
            key={alert.id}
            alert={alert}
            onClose={() => setRecentToasts(prev => prev.filter(a => a.id !== alert.id))}
          />
        ))}
      </div>

      <div>
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Security Overview</h2>
        <p className="text-sm text-gray-400">
           Monitoring anomalies across IoT network in real-time
        </p>
      </div>
    <IPScanner />
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15
            }
          }
        }}
        >
    
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
        <StatCard
          title="Total Devices"
          value={mockDevices.length}
          icon={Monitor}
          trend={{ value: 5, isPositive: true }}
        />
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
        <StatCard
          title="Active Devices"
          value={activeDevices}
          icon={Wifi}
        />
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
        <StatCard
          title="Alerts Today"
          value={todayAlerts}
          icon={AlertTriangle}
          trend={{ value: 12, isPositive: false }}
        />
        </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
        <StatCard
          title="Network Risk"
          value={`${riskScore}%`}
          icon={Shield}
        />
        </motion.div>
      </motion.div>

      <SimulationControlPanel />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TrafficChart data={trafficData} title="Real-Time Network Traffic" />
        </div>
        <div>
          <RiskGauge score={riskScore} />
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Alerts</h3>
        <AlertFeed alerts={alerts} maxItems={5} />
      </div>
    </motion.div>
  );
};
