import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiPlay, FiRefreshCw, FiPower, FiShield, FiUnlock, FiLock, FiAlertTriangle, FiCheckCircle, FiAward, FiMessageSquare, FiSend } from 'react-icons/fi';
import { SiMongodb } from 'react-icons/si';

interface LogEntry {
  timestamp: string;
  type: 'info' | 'db' | 'auth' | 'error';
  message: string;
}

export default function DevLab() {
  const [activeTab, setActiveTab] = useState<'telematics' | 'jwt' | 'cbse' | 'helpnexus'>('telematics');
  
  // --- Telematics Simulator State ---
  const [speed, setSpeed] = useState(45);
  const [ignition, setIgnition] = useState(true);
  const [coords, setCoords] = useState({ lat: 22.7196, lng: 75.8577 }); // Indore Coordinates
  const [logs, setLogs] = useState<LogEntry[]>([
    { timestamp: '12:00:00', type: 'info', message: 'Telematics listener online. Listening for Samsara webhooks...' }
  ]);
  const [payloadCode, setPayloadCode] = useState('');
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  // --- JWT Simulator State ---
  const [selectedRole, setSelectedRole] = useState<'Guest' | 'Student' | 'Doctor' | 'Admin'>('Guest');
  const [encodedToken, setEncodedToken] = useState('');
  const [isTokenValid, setIsTokenValid] = useState(true);
  const [decodedHeader, setDecodedHeader] = useState({});
  const [decodedPayload, setDecodedPayload] = useState({});
  const [authResponse, setAuthResponse] = useState<{ status: number; message: string } | null>(null);

  // --- CBSE Grade Calculator State ---
  const [cbseMarks, setCbseMarks] = useState({
    english: 85,
    mathematics: 95,
    science: 90,
    socialScience: 88,
    hindi: 82,
  });

  // --- HelpNexus Simulator State ---
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: "Welcome! I am HelpNexus assistant trained on Ankit Mewada's professional background. Ask me anything about his skills, experience, projects, or how to contact him!" }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Helper to add logs
  const addLog = (type: 'info' | 'db' | 'auth' | 'error', message: string) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-20), { timestamp: time, type, message }]);
  };

  // Generate simulated Samsara telematics payload
  const updatePayload = (currentSpeed: number, currentIgnition: boolean, currentCoords: typeof coords) => {
    const data = {
      event_type: 'vehicle_ping',
      telematics_source: 'Samsara-IoT-v2',
      vehicle_id: 'FLEET-014',
      ignition_state: currentIgnition ? 'ON' : 'OFF',
      gps: {
        latitude: parseFloat(currentCoords.lat.toFixed(6)),
        longitude: parseFloat(currentCoords.lng.toFixed(6)),
        speed_mph: currentSpeed,
        heading_degrees: 132
      },
      telemetry: {
        engine_coolant_temp_c: 88,
        fuel_percent: 74.5,
        odometer_meters: 104509
      },
      timestamp: new Date().toISOString()
    };
    setPayloadCode(JSON.stringify(data, null, 2));
  };

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Auto-scroll chat
  const autoScrollChat = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    autoScrollChat();
  }, [chatMessages, isBotTyping]);

  // Initial telematics setup
  useEffect(() => {
    updatePayload(speed, ignition, coords);
  }, []);

  // --- Handle Telematics Actions ---
  const handleAccelerate = () => {
    if (!ignition) {
      addLog('error', 'Inbound payload rejected: Cannot accelerate vehicle. Ignition is OFF.');
      return;
    }
    const newSpeed = Math.min(speed + 15, 110);
    setSpeed(newSpeed);
    addLog('info', `Speed change event captured. Transmitting payload to /api/v1/telemetry...`);
    
    // Simulate API delay
    setTimeout(() => {
      addLog('db', `MongoDB query complete: Updated status for FLEET-014 in telemetry_hourly. Time: 1.2ms`);
      updatePayload(newSpeed, ignition, coords);
    }, 300);
  };

  const handleGPSPing = () => {
    // Add minor offsets to simulate movement
    const offsetLat = (Math.random() - 0.5) * 0.005;
    const offsetLng = (Math.random() - 0.5) * 0.005;
    const newCoords = { lat: coords.lat + offsetLat, lng: coords.lng + offsetLng };
    setCoords(newCoords);
    addLog('info', `Inbound GPS Ping coordinates: [${newCoords.lat.toFixed(5)}, ${newCoords.lng.toFixed(5)}]`);
    
    setTimeout(() => {
      addLog('db', `MongoDB insert successful: Logged raw coordinates packet. Schema validation passed.`);
      updatePayload(speed, ignition, newCoords);
    }, 200);
  };

  const handleToggleIgnition = () => {
    const nextState = !ignition;
    setIgnition(nextState);
    const nextSpeed = nextState ? speed : 0;
    if (!nextState) setSpeed(0);

    addLog('info', `Ignition state changed to: ${nextState ? 'ON' : 'OFF'}`);
    setTimeout(() => {
      addLog('db', `MongoDB schema update: Logged vehicle status 'FLEET-014' as ${nextState ? 'Active' : 'Standby'}`);
      updatePayload(nextSpeed, nextState, coords);
    }, 250);
  };

  // --- JWT Simulation Logic ---
  const generateJWT = (role: typeof selectedRole) => {
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = {
      sub: 'ankit_mewada_1402',
      name: 'Ankit Mewada',
      role: role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
      iss: 'auth.ankit.dev'
    };
    
    setDecodedHeader(header);
    setDecodedPayload(payload);

    // Mock base64 encoding helper
    const headerB64 = btoa(JSON.stringify(header)).replace(/=/g, '');
    const payloadB64 = btoa(JSON.stringify(payload)).replace(/=/g, '');
    const mockSignature = 's3cr3t_s1gn4tur3_hash_am';
    
    const token = `${headerB64}.${payloadB64}.${mockSignature}`;
    setEncodedToken(token);
    setIsTokenValid(true);
  };

  useEffect(() => {
    generateJWT(selectedRole);
    setAuthResponse(null);
  }, [selectedRole]);

  const handleTokenChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setEncodedToken(val);
    
    // Simple validation: check if signature matches original mock signature
    const parts = val.split('.');
    if (parts.length === 3 && parts[2] === 's3cr3t_s1gn4tur3_hash_am') {
      setIsTokenValid(true);
      try {
        setDecodedHeader(JSON.parse(atob(parts[0])));
        setDecodedPayload(JSON.parse(atob(parts[1])));
      } catch (err) {
        setIsTokenValid(false);
      }
    } else {
      setIsTokenValid(false);
    }
  };

  const handleTestEndpoint = (endpoint: 'public' | 'admin') => {
    if (!isTokenValid) {
      setAuthResponse({
        status: 401,
        message: 'Unauthorized: Invalid JWT token signature! Verification failed.'
      });
      return;
    }

    if (endpoint === 'public') {
      setAuthResponse({
        status: 200,
        message: `Success: Allowed access. Welcome, ${decodedPayload && 'name' in decodedPayload ? (decodedPayload as any).name : 'Guest'}!`
      });
    } else {
      const currentRole = decodedPayload && 'role' in decodedPayload ? (decodedPayload as any).role : '';
      if (currentRole === 'Admin') {
        setAuthResponse({
          status: 200,
          message: 'Access Granted: Welcome Admin! You possess the required RBAC clearance.'
        });
      } else {
        setAuthResponse({
          status: 403,
          message: `Forbidden: Access Denied. Required role: Admin. Your current role: ${currentRole || 'None'}`
        });
      }
    }
  };

  // --- CBSE Calculator Logic ---
  const handleCbseMarkChange = (subject: keyof typeof cbseMarks, value: string) => {
    const num = Math.min(Math.max(parseInt(value) || 0, 0), 100);
    setCbseMarks(prev => ({ ...prev, [subject]: num }));
  };

  const getCbseGradeAndPoint = (score: number) => {
    if (score >= 91) return { grade: 'A1', gp: 10.0, color: 'text-emerald-400' };
    if (score >= 81) return { grade: 'A2', gp: 9.0, color: 'text-emerald-500' };
    if (score >= 71) return { grade: 'B1', gp: 8.0, color: 'text-cyan-400' };
    if (score >= 61) return { grade: 'B2', gp: 7.0, color: 'text-cyan-500' };
    if (score >= 51) return { grade: 'C1', gp: 6.0, color: 'text-yellow-400' };
    if (score >= 41) return { grade: 'C2', gp: 5.0, color: 'text-yellow-500' };
    if (score >= 33) return { grade: 'D', gp: 4.0, color: 'text-orange-400' };
    return { grade: 'E (Essential Repeat)', gp: 0.0, color: 'text-red-500 font-bold' };
  };

  const subjects = Object.keys(cbseMarks) as Array<keyof typeof cbseMarks>;
  const totalObtained = subjects.reduce((sum, sub) => sum + cbseMarks[sub], 0);
  const totalPossible = subjects.length * 100;
  const cbsePercentage = (totalObtained / totalPossible) * 100;
  
  const sumOfGps = subjects.reduce((sum, sub) => sum + getCbseGradeAndPoint(cbseMarks[sub]).gp, 0);
  const cbseCgpa = sumOfGps / subjects.length;

  // --- HelpNexus Chatbot Logic ---
  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userText = userInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setUserInput('');
    setIsBotTyping(true);

    setTimeout(() => {
      let botResponse = "";
      const textLower = userText.toLowerCase();

      if (textLower.includes('skill') || textLower.includes('stack') || textLower.includes('technolog')) {
        botResponse = "Ankit's toolbox is highly modern! His core stack includes JavaScript, TypeScript, Node.js (Express), React, MongoDB, PostgreSQL, and MySQL. He is also proficient in DevOps tools like AWS and Docker, and has built highly scalable real-time systems.";
      } else if (textLower.includes('project') || textLower.includes('portfolio') || textLower.includes('work')) {
        botResponse = "Ankit has worked on several impressive projects: \n1. **HelpNexus** (AI Support Chatbot SaaS - Live at helpnexus.in)\n2. **Fleet Management System** (Real-time tracking with Samsara/Geotab APIs)\n3. **CBSE Result Management System** (Complete school report card suite)\n4. **University ERP Portal** (Integrated student management & Paytm API)\n5. **Hospital Management System** (Role-based secure administration)\n6. **Claims Nidan** (Medical insurance escalation platform)";
      } else if (textLower.includes('experience') || textLower.includes('job') || textLower.includes('resume') || textLower.includes('career')) {
        botResponse = "Ankit Mewada is currently a Backend Developer at Infinity Genesis Technology (IG Techso) working on high-volume telematics stream APIs. Prior to this, he was a Full Stack Developer at Sri Satya Sai University, leading the core ERP development.";
      } else if (textLower.includes('contact') || textLower.includes('email') || textLower.includes('hire') || textLower.includes('phone')) {
        botResponse = "You can easily reach Ankit by scrolling down to the Contact section below, or drop him a direct message right here! He is always open to exciting new opportunities, collaborative consulting, and freelance full-stack architectures.";
      } else {
        botResponse = "Ankit Mewada is a dynamic Full Stack and Backend Engineer who specializes in MERN stack, AWS deployment, Docker containerization, and handling high-traffic APIs (like real-time vehicle GPS streams). If you have a specific question about his work, try asking about his 'skills', 'experience', or 'projects'!";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
      setIsBotTyping(false);
    }, 850);
  };

  return (
    <section id="devlab" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-b border-slate-900">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 z-10 relative">

        {/* Section Title */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            Interactive Playroom
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Developer <span className="text-purple-400">Sandbox</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            Test the live simulations of backend microservices directly in your browser. 
            Interact with simulated vehicle telematics or test JWT authentication.
          </p>
          <div className="w-20 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-4 mx-auto" />
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-10">
          <div className="p-1 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-wrap gap-1 justify-center max-w-4xl">
            <button
              onClick={() => setActiveTab('telematics')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'telematics'
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FiCpu className="w-4 h-4 shrink-0" />
              <span>Telematics Stream</span>
            </button>
            <button
              onClick={() => setActiveTab('jwt')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'jwt'
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FiShield className="w-4 h-4 shrink-0" />
              <span>JWT & RBAC Lab</span>
            </button>
            <button
              onClick={() => setActiveTab('cbse')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'cbse'
                  ? 'bg-amber-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FiAward className="w-4 h-4 shrink-0" />
              <span>CBSE Grade Lab</span>
            </button>
            <button
              onClick={() => setActiveTab('helpnexus')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${
                activeTab === 'helpnexus'
                  ? 'bg-pink-600 text-white shadow-[0_0_15px_rgba(219,39,119,0.3)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FiMessageSquare className="w-4 h-4 shrink-0" />
              <span>HelpNexus AI Bot</span>
            </button>
          </div>
        </div>

        {/* Dynamic Sandbox Display */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Telematics Live Dashboard */}
            {activeTab === 'telematics' && (
              <motion.div
                key="telematics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Control Panel (left) */}
                <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-card space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Simulate Vehicle IoT</h3>
                    <p className="text-xs text-slate-400 mb-6">
                      Fleet Management System ingests vehicle speeds and GPS locations in real-time. Trigger mock telemetry below.
                    </p>

                    {/* Dashboard Readout Display */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl text-center">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                          Speedometer
                        </span>
                        <span className="text-2xl font-black text-cyan-400 tracking-tight">
                          {speed} <span className="text-xs font-medium text-slate-500">MPH</span>
                        </span>
                      </div>
                      <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl text-center">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                          Engine State
                        </span>
                        <span className={`text-xl font-bold ${ignition ? 'text-emerald-400' : 'text-red-500'} tracking-wide`}>
                          {ignition ? 'RUNNING' : 'STOPPED'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl font-mono text-xs text-slate-400 space-y-1.5 mb-6">
                      <div><span className="text-slate-500">Latitude:</span> <span className="text-white">{coords.lat.toFixed(5)}</span></div>
                      <div><span className="text-slate-500">Longitude:</span> <span className="text-white">{coords.lng.toFixed(5)}</span></div>
                      <div><span className="text-slate-500">GPS Ping Status:</span> <span className="text-emerald-400">Excellent</span></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-4 border-t border-slate-900">
                    <button
                      onClick={handleAccelerate}
                      className="w-full py-3 bg-cyan-950/40 hover:bg-cyan-500 hover:text-slate-950 border border-cyan-800 text-cyan-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <FiPlay className="w-4 h-4 animate-pulse" />
                      <span>Trigger Accelerate (+15 MPH)</span>
                    </button>
                    <button
                      onClick={handleGPSPing}
                      className="w-full py-3 bg-purple-950/20 hover:bg-purple-600 hover:text-white border border-purple-800/60 text-purple-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <FiRefreshCw className="w-4 h-4 animate-spin-slow" />
                      <span>Simulate GPS Location Change</span>
                    </button>
                    <button
                      onClick={handleToggleIgnition}
                      className={`w-full py-3 font-bold text-xs uppercase tracking-wider rounded-xl transition-all border flex items-center justify-center gap-2 ${
                        ignition
                          ? 'bg-red-950/40 hover:bg-red-600 hover:text-white border-red-900 text-red-400'
                          : 'bg-emerald-950/40 hover:bg-emerald-600 hover:text-white border-emerald-900 text-emerald-400'
                      }`}
                    >
                      <FiPower className="w-4 h-4" />
                      <span>{ignition ? 'Turn Ignition OFF' : 'Turn Ignition ON'}</span>
                    </button>
                  </div>
                </div>

                {/* Live Console Logger (right) */}
                <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/90 shadow-2xl relative overflow-hidden h-[420px]">
                  {/* Console Header */}
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-900 bg-slate-900/40">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <SiMongodb className="text-emerald-400 animate-pulse" />
                      Fleet Telematics API Logs
                    </span>
                  </div>

                  {/* Logs body */}
                  <div 
                    ref={logContainerRef}
                    className="flex-1 p-4 font-mono text-xs space-y-2 overflow-y-auto no-scrollbar scroll-smooth"
                  >
                    {logs.map((log, i) => (
                      <div key={i} className="leading-relaxed">
                        <span className="text-slate-500">[{log.timestamp}]</span>{' '}
                        {log.type === 'db' && <span className="text-emerald-400 font-bold">[DB]</span>}
                        {log.type === 'info' && <span className="text-cyan-400 font-bold">[API]</span>}
                        {log.type === 'error' && <span className="text-red-500 font-bold">[ERR]</span>}
                        <span className="text-slate-300 ml-1.5">{log.message}</span>
                      </div>
                    ))}
                  </div>

                  {/* Inbound webhook JSON representation */}
                  <div className="border-t border-slate-900 p-4 bg-slate-950/60 max-h-[160px] overflow-y-auto no-scrollbar">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600 block mb-1">
                      Inbound API Hook Payload (JSON):
                    </span>
                    <pre className="text-[10px] text-cyan-300/90 font-mono select-all leading-normal">
                      {payloadCode}
                    </pre>
                  </div>
                </div>

              </motion.div>
            )}

            {/* Tab 2: JWT Security Playground */}
            {activeTab === 'jwt' && (
              <motion.div
                key="jwt"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Token Decoders and controls (left) */}
                <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-card space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white">Security Playroom</h3>
                    <p className="text-xs text-slate-400">
                      Change access roles to generate authenticated tokens, then inspect the signature.
                    </p>

                    {/* Role Picker */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Select Current User Role
                      </label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value as any)}
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-200 text-sm font-semibold focus:outline-none focus:border-purple-500/50"
                      >
                        <option value="Guest">Guest (Default)</option>
                        <option value="Student">Student (University ERP)</option>
                        <option value="Doctor">Doctor (Hospital Management)</option>
                        <option value="Admin">Admin (Full System Access)</option>
                      </select>
                    </div>

                    {/* Access Verification Buttons */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                        Test Authentication Gateway
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => handleTestEndpoint('public')}
                          className="py-2.5 bg-slate-950 border border-slate-850 text-xs text-slate-300 font-bold tracking-wider hover:border-cyan-500/40 rounded-xl transition-all"
                        >
                          Hit /public-stats
                        </button>
                        <button
                          onClick={() => handleTestEndpoint('admin')}
                          className="py-2.5 bg-slate-950 border border-slate-850 text-xs text-slate-300 font-bold tracking-wider hover:border-purple-500/40 rounded-xl transition-all"
                        >
                          Hit /admin-panel
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Auth response terminal */}
                  <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl min-h-[100px] flex flex-col justify-center">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">
                      Gateway Response Status:
                    </span>
                    {authResponse ? (
                      <div className="flex items-start gap-2">
                        {authResponse.status === 200 ? (
                          <FiCheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                        ) : (
                          <FiAlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                        )}
                        <div>
                          <span className={`text-xs font-bold font-mono ${authResponse.status === 200 ? 'text-emerald-400' : 'text-red-500'}`}>
                            HTTP {authResponse.status}
                          </span>
                          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{authResponse.message}</p>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-600 font-mono italic">
                        Select a test endpoint above to review validation response.
                      </span>
                    )}
                  </div>
                </div>

                {/* JWT Editor and Parser Visualizer (right) */}
                <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-900 bg-slate-950/90 shadow-2xl relative overflow-hidden">
                  
                  {/* Visual Headers */}
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-900 bg-slate-900/40">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      {isTokenValid ? (
                        <FiUnlock className="text-emerald-400" />
                      ) : (
                        <FiLock className="text-red-500" />
                      )}
                      Signature State: {isTokenValid ? 'Verified' : 'Invalid / Tampered'}
                    </span>
                    <span className="text-[10px] font-semibold uppercase text-slate-500 bg-slate-950 px-2 py-0.5 rounded-md border border-slate-850">
                      jwt.io simulator
                    </span>
                  </div>

                  <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 h-[350px] overflow-y-auto no-scrollbar">
                    {/* Encoded JWT editor */}
                    <div className="flex flex-col space-y-1.5">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                        Encoded Token (Try editing this!)
                      </span>
                      <textarea
                        value={encodedToken}
                        onChange={handleTokenChange}
                        rows={14}
                        className="w-full flex-1 p-3 bg-slate-950 border border-slate-850 rounded-xl font-mono text-[10px] text-purple-400 leading-normal select-all focus:outline-none focus:border-purple-500/40 resize-none"
                      />
                    </div>

                    {/* Decoded JWT visual segments */}
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-red-400">
                          HEADER: ALGORITHM & TOKEN TYPE
                        </span>
                        <pre className="p-3 bg-red-950/10 border border-red-950/30 rounded-xl text-[10px] text-red-300 font-mono select-none">
                          {JSON.stringify(decodedHeader, null, 2)}
                        </pre>
                      </div>

                      {/* Payload */}
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400">
                          PAYLOAD: DATA CLAIMS & ROLES
                        </span>
                        <pre className="p-3 bg-cyan-950/10 border border-cyan-950/30 rounded-xl text-[10px] text-cyan-300 font-mono select-none">
                          {JSON.stringify(decodedPayload, null, 2)}
                        </pre>
                      </div>

                      {/* Signature Alert */}
                      <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-[10px] font-mono text-slate-400 select-none">
                        HMACSHA256(
                        <span className="text-red-400">base64UrlHeader</span> + "." +
                        <span className="text-cyan-400">base64UrlPayload</span>,
                        <span className="text-slate-500">am_jwt_secret_key</span>
                        )
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {/* Tab 3: CBSE Scholastic Calculator */}
            {activeTab === 'cbse' && (
              <motion.div
                key="cbse"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Sliders Panel (left) */}
                <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-card space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Academic Grade Portal</h3>
                    <p className="text-xs text-slate-400 mb-6">
                      Drag the sliders to adjust subject scores. The CBSE scholastic engine will compute grades, grade points, and report metrics instantly.
                    </p>

                    <div className="space-y-4">
                      {subjects.map((sub) => (
                        <div key={sub} className="space-y-1.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="capitalize font-semibold text-slate-300">
                              {sub.replace(/([A-Z])/g, ' $1')}
                            </span>
                            <span className="font-bold text-cyan-400 font-mono bg-cyan-950/40 border border-cyan-900/30 px-2 py-0.5 rounded">
                              {cbseMarks[sub]}/100
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={cbseMarks[sub]}
                            onChange={(e) => handleCbseMarkChange(sub, e.target.value)}
                            className="w-full accent-cyan-500 bg-slate-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary card */}
                  <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl space-y-3 pt-4 border-t border-slate-900">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                      Grading Standard Applied:
                    </span>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      CBSE Continuous and Comprehensive Evaluation (CCE) scholastic calculation scheme for secondary education.
                    </p>
                  </div>
                </div>

                {/* Report Card & Analytics (right) */}
                <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-900 bg-slate-950/90 shadow-2xl relative overflow-hidden p-6 space-y-6">
                  <div>
                    <div className="flex justify-between items-center border-b border-slate-900 pb-4 mb-6">
                      <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <FiAward className="text-amber-400 animate-pulse" />
                        Automated Report Card
                      </span>
                      <span className="text-[10px] font-semibold uppercase text-amber-500 bg-amber-950/30 px-2 py-0.5 rounded-md border border-amber-900/30">
                        Official CCE Format
                      </span>
                    </div>

                    {/* Subject analysis table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-400">
                        <thead>
                          <tr className="border-b border-slate-900 text-slate-500 font-bold uppercase tracking-wider">
                            <th className="pb-3 font-semibold">Subject</th>
                            <th className="pb-3 text-center font-semibold">Marks</th>
                            <th className="pb-3 text-center font-semibold">Grade</th>
                            <th className="pb-3 text-right font-semibold">Grade Point</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-900/40">
                          {subjects.map((sub) => {
                            const { grade, gp, color } = getCbseGradeAndPoint(cbseMarks[sub]);
                            return (
                              <tr key={sub} className="hover:bg-slate-900/20">
                                <td className="py-2.5 capitalize font-medium text-slate-300">
                                  {sub.replace(/([A-Z])/g, ' $1')}
                                </td>
                                <td className="py-2.5 text-center font-mono font-bold text-white">
                                  {cbseMarks[sub]}
                                </td>
                                <td className={`py-2.5 text-center font-bold ${color}`}>
                                  {grade}
                                </td>
                                <td className="py-2.5 text-right font-mono font-bold text-slate-300">
                                  {gp.toFixed(1)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Calculations and overall scores */}
                  <div className="grid grid-cols-3 gap-4 border-t border-slate-900 pt-6">
                    <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-xl text-center">
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                        Total Obtained
                      </span>
                      <span className="text-xl font-bold text-white">
                        {totalObtained} <span className="text-xs text-slate-500">/ {totalPossible}</span>
                      </span>
                    </div>
                    <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-xl text-center">
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                        Percentage
                      </span>
                      <span className="text-xl font-bold text-cyan-400">
                        {cbsePercentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-xl text-center">
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block mb-1">
                        CGPA Result
                      </span>
                      <span className="text-xl font-bold text-amber-400">
                        {cbseCgpa.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 4: HelpNexus Chatbot SaaS Widget */}
            {activeTab === 'helpnexus' && (
              <motion.div
                key="helpnexus"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                {/* Integration Panel (left) */}
                <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-card space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
                      <h3 className="text-xl font-bold text-white">HelpNexus AI Widget</h3>
                    </div>
                    <p className="text-xs text-slate-400 mb-6">
                      An AI chatbot trained on custom knowledge bases. Embed on any website with a single-line script tag.
                    </p>

                    <div className="space-y-4">
                      {/* Stats */}
                      <div className="p-4 bg-slate-950/80 border border-slate-850 rounded-xl font-mono text-xs text-slate-400 space-y-2">
                        <div className="flex justify-between"><span className="text-slate-500">Service Status:</span> <span className="text-emerald-400 font-bold">ONLINE</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Knowledge Ingested:</span> <span className="text-white">Ankit's CV, Projects</span></div>
                        <div className="flex justify-between"><span className="text-slate-500">Embed Widget Id:</span> <span className="text-purple-400 font-semibold">widget_am_9872</span></div>
                      </div>

                      {/* Embed Code Block */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                          Embed Widget Snippet:
                        </span>
                        <pre className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-[10px] text-pink-300 font-mono select-all overflow-x-auto whitespace-pre no-scrollbar">
                          {`<script
  src="https://helpnexus.in/widget.js"
  data-widget-id="widget_am_9872"
  async>
</script>`}
                        </pre>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Badge Link */}
                  <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Project Endpoint</span>
                      <a href="https://helpnexus.in" target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-pink-400 hover:underline flex items-center gap-1">
                        helpnexus.in
                      </a>
                    </div>
                    <span className="text-[10px] font-bold text-white bg-pink-600/30 border border-pink-900 px-2 py-1 rounded-md">
                      Production Live
                    </span>
                  </div>
                </div>

                {/* Simulated Chatbox Widget (right) */}
                <div className="lg:col-span-7 flex flex-col rounded-2xl border border-slate-900 bg-slate-950/90 shadow-2xl relative overflow-hidden h-[420px]">
                  {/* Chatbot Header */}
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-900 bg-slate-900/40">
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <FiMessageSquare className="text-pink-400" />
                      HelpNexus AI Chatbot
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      AI Live
                    </span>
                  </div>

                  {/* Messages Area */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3 scroll-smooth no-scrollbar">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-pink-600 text-white rounded-tr-none'
                              : 'bg-slate-900 text-slate-200 border border-slate-850 rounded-tl-none'
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                    {isBotTyping && (
                      <div className="flex justify-start">
                        <div className="max-w-[80%] p-3 bg-slate-900 text-slate-400 border border-slate-850 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                          <span className="font-mono italic">NexusBot is thinking</span>
                          <span className="flex gap-1">
                            <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce" />
                            <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce delay-150" />
                            <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce delay-300" />
                          </span>
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Input Form */}
                  <form onSubmit={handleSendChatMessage} className="p-3 border-t border-slate-950 bg-slate-950/60 flex gap-2">
                    <input
                      type="text"
                      placeholder="Ask about Ankit's skills, experience, or projects..."
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      className="flex-1 px-4 py-2 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-pink-500/50"
                    />
                    <button
                      type="submit"
                      className="p-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-xl transition-all"
                    >
                      <FiSend className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
