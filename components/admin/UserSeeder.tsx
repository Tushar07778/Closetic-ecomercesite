import React, { useState } from 'react';
import { seedUsers } from '../../utils/seedUsers';

const UserSeeder: React.FC = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [logs, setLogs] = useState<string[]>([]);

    const handleSeed = async () => {
        setIsRunning(true);
        setLogs(['🌱 Starting user seeding...']);

        // Override console.log to capture logs
        const originalLog = console.log;
        console.log = (...args) => {
            setLogs(prev => [...prev, args.join(' ')]);
            originalLog(...args);
        };

        try {
            const seedResult = await seedUsers();
            setResult(seedResult);
            setLogs(prev => [...prev, '\n✅ Seeding completed!']);
        } catch (error) {
            setLogs(prev => [...prev, `\n❌ Error: ${error}`]);
        } finally {
            console.log = originalLog;
            setIsRunning(false);
        }
    };

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-serif text-brand-900">User Seeder Tool</h3>
                    <p className="text-sm text-gray-500 mt-1">Add 10 sample users to Firestore</p>
                </div>
                <i className="fas fa-users-cog text-3xl text-brand-500"></i>
            </div>

            <div className="space-y-4">
                <button
                    onClick={handleSeed}
                    disabled={isRunning}
                    className="w-full bg-brand-900 text-white px-6 py-3 rounded hover:bg-brand-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isRunning ? (
                        <>
                            <i className="fas fa-spinner fa-spin mr-2"></i>
                            Seeding Users...
                        </>
                    ) : (
                        <>
                            <i className="fas fa-seedling mr-2"></i>
                            Seed Sample Users
                        </>
                    )}
                </button>

                {result && (
                    <div className="bg-green-50 border border-green-200 rounded p-4">
                        <h4 className="font-semibold text-green-900 mb-2">Seeding Results:</h4>
                        <div className="space-y-1 text-sm">
                            <p className="text-green-700">✅ Successful: {result.successCount}</p>
                            <p className="text-red-700">❌ Failed: {result.failCount}</p>
                            <p className="text-gray-700">📦 Total: {result.total}</p>
                        </div>
                    </div>
                )}

                {logs.length > 0 && (
                    <div className="bg-gray-900 text-green-400 rounded p-4 max-h-64 overflow-y-auto font-mono text-xs">
                        {logs.map((log, idx) => (
                            <div key={idx} className="mb-1">{log}</div>
                        ))}
                    </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                    <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                        <i className="fas fa-info-circle mr-2"></i>
                        Sample Users Info:
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                        <li>10 demo users will be added</li>
                        <li>Users have realistic names and emails</li>
                        <li>Includes order counts and spending data</li>
                        <li>1 blocked user for testing</li>
                        <li>Various join dates and activity</li>
                        <li>Profile pictures auto-generated</li>
                    </ul>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
                    <h4 className="font-semibold text-yellow-900 mb-2 flex items-center">
                        <i className="fas fa-exclamation-triangle mr-2"></i>
                        Note:
                    </h4>
                    <p className="text-sm text-yellow-800">
                        This will add sample users to your Firestore database. Run this only once for demo purposes.
                        After seeding, go to the Users page to see all registered users!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UserSeeder;
