import React, { useState } from 'react';
import { migrateProductsToFirestore, checkMigrationStatus } from '../../utils/migrateProducts';
import UserSeeder from './UserSeeder';

const MigrationTool: React.FC = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [logs, setLogs] = useState<string[]>([]);

    const handleMigrate = async () => {
        setIsRunning(true);
        setLogs(['🚀 Starting migration...']);

        // Override console.log to capture logs
        const originalLog = console.log;
        console.log = (...args) => {
            setLogs(prev => [...prev, args.join(' ')]);
            originalLog(...args);
        };

        try {
            const migrationResult = await migrateProductsToFirestore();
            setResult(migrationResult);
            setLogs(prev => [...prev, '\n✅ Migration completed!']);
        } catch (error) {
            setLogs(prev => [...prev, `\n❌ Error: ${error}`]);
        } finally {
            console.log = originalLog;
            setIsRunning(false);
        }
    };

    const handleCheck = async () => {
        setLogs(['📊 Checking migration status...']);
        const originalLog = console.log;
        console.log = (...args) => {
            setLogs(prev => [...prev, args.join(' ')]);
            originalLog(...args);
        };

        await checkMigrationStatus();
        console.log = originalLog;
    };

    return (
        <div className="space-y-6">
            {/* Product Migration */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-serif text-brand-900">Product Migration Tool</h3>
                        <p className="text-sm text-gray-500 mt-1">Migrate 20 wedding products to Firestore</p>
                    </div>
                    <i className="fas fa-database text-3xl text-brand-500"></i>
                </div>

                <div className="space-y-4">
                    <div className="flex space-x-3">
                        <button
                            onClick={handleCheck}
                            disabled={isRunning}
                            className="flex-1 bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <i className="fas fa-search mr-2"></i>
                            Check Status
                        </button>
                        <button
                            onClick={handleMigrate}
                            disabled={isRunning}
                            className="flex-1 bg-brand-900 text-white px-6 py-3 rounded hover:bg-brand-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isRunning ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    Migrating...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-upload mr-2"></i>
                                    Start Migration
                                </>
                            )}
                        </button>
                    </div>

                    {result && (
                        <div className="bg-green-50 border border-green-200 rounded p-4">
                            <h4 className="font-semibold text-green-900 mb-2">Migration Results:</h4>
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
                            Instructions:
                        </h4>
                        <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                            <li>Click "Check Status" to see if products are already migrated</li>
                            <li>Click "Start Migration" to migrate all 20 products to Firestore</li>
                            <li>Wait for the process to complete (takes ~5-10 seconds)</li>
                            <li>After migration, products will appear in the Products page</li>
                            <li>You only need to run this once!</li>
                        </ol>
                    </div>
                </div>
            </div>

            {/* User Seeder */}
            <UserSeeder />
        </div>
    );
};

export default MigrationTool;
